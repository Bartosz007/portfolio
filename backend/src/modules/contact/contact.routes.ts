import { Router } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { sendContactMessage } from "./contact.service.js";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(1).max(5000),
  website: z.string().max(0).optional(),
});

export const contactRouter = Router();

const rateLimitWindowMs = 3 * 60 * 1000;

contactRouter.post(
  "/",
  rateLimit({
    windowMs: rateLimitWindowMs,
    limit: 1,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: (req, res) => {
      const resetTime = (req as typeof req & { rateLimit?: { resetTime?: Date } }).rateLimit?.resetTime;
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil(((resetTime?.getTime() ?? Date.now() + rateLimitWindowMs) - Date.now()) / 1000),
      );

      res.setHeader("Retry-After", retryAfterSeconds);
      res.status(429).json({
        code: "CONTACT_RATE_LIMITED",
        message: "Z tego adresu IP można wysłać jedną wiadomość co 3 minuty.",
        retryAfterSeconds,
      });
    },
  }),
  async (req, res) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: "Please check the form fields and try again." });
      return;
    }

    // Silently accept honeypot submissions without sending email.
    if (parsed.data.website) {
      res.status(202).json({ message: "Message received." });
      return;
    }

    try {
      await sendContactMessage(parsed.data);
      res.status(202).json({ message: "Message sent." });
    } catch {
      res.status(503).json({ message: "Email delivery is temporarily unavailable." });
    }
  },
);

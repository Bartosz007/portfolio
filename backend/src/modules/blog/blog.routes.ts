import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../middleware/auth.js";
import { getPost, listPosts, savePost } from "./blog.service.js";
const schema = z.object({
  title: z.string().min(1).max(180),
  slug: z.string().min(1).max(220),
  excerpt: z.string().min(1).max(500),
  contentMarkdown: z.string().min(1),
  imageUrl: z.string().min(1).max(500),
  category: z.string().min(1).max(120),
  isPublished: z.boolean().default(true),
  publishedAtUtc: z.string().datetime().nullable().optional(),
  tags: z.array(z.string()).default([]),
});
export const blogRouter = Router();
blogRouter.get("/", async (_req, res) => res.json(await listPosts()));
blogRouter.get("/:id", async (req, res) => {
  const result = await getPost(Number(req.params.id));
  result ? res.json(result) : res.sendStatus(404);
});
blogRouter.post("/", requireAuth, async (req, res) =>
  res.status(201).json(await savePost(schema.parse(req.body))),
);

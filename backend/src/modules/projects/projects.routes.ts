import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../middleware/auth.js";
import { getProject, listProjects, saveProject } from "./projects.service.js";

const schema = z.object({
  title: z.string().min(1).max(180),
  slug: z.string().min(1).max(220),
  summary: z.string().min(1).max(500),
  description: z.string().min(1),
  imageUrl: z.string().min(1).max(500),
  category: z.string().min(1).max(120),
  color: z.string().min(1).max(32),
  publishedLabel: z.string().min(1).max(80),
  client: z.string().nullable().optional(),
  githubUrl: z.string().url().nullable().optional(),
  demoUrl: z.string().url().nullable().optional(),
  fullDescription: z.string().nullable().optional(),
  isPublished: z.boolean().default(true),
  publishedAtUtc: z.string().datetime().nullable().optional(),
  tags: z.array(z.string()).default([]),
  technologies: z
    .array(z.object({ name: z.string(), purpose: z.string() }))
    .default([]),
  screenshots: z.array(z.string()).default([]),
  metrics: z
    .array(z.object({ label: z.string(), value: z.string() }))
    .default([]),
  timeline: z
    .array(
      z.object({
        phase: z.string(),
        description: z.string(),
        duration: z.string(),
      }),
    )
    .default([]),
  challenges: z.array(z.string()).default([]),
  solutions: z.array(z.string()).default([]),
  features: z.array(z.string()).default([]),
  impact: z.array(z.string()).default([]),
  testimonial: z
    .object({ quote: z.string(), author: z.string(), role: z.string() })
    .nullable()
    .optional(),
});
export const projectsRouter = Router();
projectsRouter.get("/", async (_req, res) => res.json(await listProjects()));
projectsRouter.get("/:id", async (req, res) => {
  const result = await getProject(Number(req.params.id));
  result ? res.json(result) : res.sendStatus(404);
});
projectsRouter.post("/", requireAuth, async (req, res) =>
  res.status(201).json(await saveProject(schema.parse(req.body))),
);

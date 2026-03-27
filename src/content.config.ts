import { defineCollection, z } from "astro:content";

const questions = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    question: z.string(),
    shortAnswer: z.string(),
    followUps: z.array(z.string()).default([]),
    keyPoints: z.array(z.string()).default([]),
    pitfalls: z.array(z.string()).default([]),
    roleFit: z.array(z.string()).default([]),
    difficulty: z.enum(["初阶", "中阶", "高阶"]),
    tags: z.array(z.string()).min(1),
    publishDate: z.coerce.date(),
    featured: z.boolean().default(false)
  })
});

const articles = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).min(1),
    publishDate: z.coerce.date(),
    featured: z.boolean().default(false)
  })
});

const topics = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    focus: z.string()
  })
});

export const collections = { questions, articles, topics };


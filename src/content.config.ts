import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One folder per project, one file per locale. The folder name is the stable ID.
const projects = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "src/content/projects" }),
  schema: ({ image }) =>
    z
      .object({
        locale: z.enum(["en"]),
        title: z.string(),
        status: z.enum(["Released", "In Development", "Paused"]),
        type: z.string(),
        tags: z.array(z.string()),
        url: z.url().optional(),
        // Exactly one entry is the flagship (src/lib/projects.ts checks this).
        flagship: z.boolean(),
        // Position in the catalog.
        order: z.number(),
        // Shown on the flagship card only.
        image: image().optional(),
        imageAlt: z.string().optional(),
        // Facts for the SoftwareApplication JSON-LD of an app.
        application: z
          .object({
            category: z.string(),
            operatingSystem: z.string(),
            price: z.string(),
            priceCurrency: z.string(),
          })
          .optional(),
      })
      .refine((data) => !data.image || data.imageAlt, {
        message: "`imageAlt` is required with `image`",
        path: ["imageAlt"],
      }),
});

export const collections = { projects };

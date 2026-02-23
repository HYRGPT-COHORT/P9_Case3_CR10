import { z } from "zod";

export const projectSchema = z.object({
  projectName: z
    .string()
    .min(1, "Project name required")
    .max(150)
    .regex(/^[a-zA-Z0-9\-/|. ]+$/, "Invalid characters"),

  projectOwnerId: z.number(),

  startDate: z.string(),
  endDate: z.string(),
});

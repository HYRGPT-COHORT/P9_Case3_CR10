import { z } from "zod";

export const createIssueSchema = z.object({
  issueSummary: z
    .string()
    .min(5, "Summary must be at least 5 characters")
    .max(150, "Summary too long")
    .regex(/^[a-zA-Z0-9\s.,|/-]+$/, "Invalid characters in summary"),

  issueDescription: z.string().max(500, "Description too long"),

  issueType: z.enum([
    "FUNCTIONAL_BUG",
    "LOGICAL_BUG",
    "UNIT_LEVEL_BUG",
    "PERFORMANCE_BUG",
    "OTHER",
  ]),

  issueProjectId: z.number(),

  issueProjectOwnerId: z.number(),

  issuePriority: z.enum(["LOW", "MEDIUM", "HIGH"]),

  issueAssigneeId: z.number(),

  issueStoryPoint: z.number().min(1, "Story point must be positive"),

  issueSprint: z.string().min(1, "Sprint is required"),

  issueStatus: z.enum(["TO_DO", "DEVELOPMENT", "TESTING", "COMPLETED"]),
});

export const updateIssueSchema = z.object({
  issueSummary: z
    .string()
    .min(5, "Summary must be at least 5 characters")
    .max(150, "Summary too long")
    .regex(/^[a-zA-Z0-9\s.,|/-]+$/, "Invalid characters in summary")
    .optional(),

  issueDescription: z.string().max(500, "Description too long").optional(),

  issueStatus: z
    .enum(["TO_DO", "DEVELOPMENT", "TESTING", "COMPLETED"])
    .optional(),
});

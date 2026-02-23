import { z } from "zod";

export const signupSchema = z.object({
  userName: z.string().min(1, "Name required"),
  userEmail: z.string().email("Invalid email"),
  userPassword: z.string().min(6, "Minimum 6 characters"),
  profilePicture: z.string().optional(),
  userRole: z.enum(["PROJECT_OWNER", "ASSIGNEE"]),
});

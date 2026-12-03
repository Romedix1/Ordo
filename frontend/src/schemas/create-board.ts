import { colorHEX } from "@/constants";
import z from "zod";

export const CreateBoardSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(100, "Title is too long"),
  description: z.string().trim().max(500, "Description too long"),
  color: z.enum(Object.keys(colorHEX), "Invalid color"),
});

export type CreateBoardValues = z.infer<typeof CreateBoardSchema>;

import { colorHEX } from "@/constants";
import z from "zod";

export const CreateBoardSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(128, "Name is too long"),
  description: z.string().trim().max(2048, "Description too long"),
  color: z.enum(Object.keys(colorHEX), "Invalid color"),
});

export type CreateBoardValues = z.infer<typeof CreateBoardSchema>;

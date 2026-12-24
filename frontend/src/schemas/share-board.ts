import z from "zod";

export const SendInviteSchema = z.object({
  email: z.email("Invalid email"),
});

export type SendInviteValues = z.infer<typeof SendInviteSchema>;

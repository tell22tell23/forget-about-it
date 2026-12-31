import { z } from "zod";

const messageSchema = z.object({
  id: z.string().uuid(),
  sender: z.enum(["bot", "user"]),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Invalid 24-hour HH:MM format"),
  text: z.string().min(1),
});

export const messagesArraySchema = z.array(messageSchema);

export type Message = z.infer<typeof messageSchema>;

export const requestSchema = z.object({
    messages: z.array(
        z.object({
            role: z.enum(["user", "assistant"]),
            content: z.string(),
        })
    ).min(1),
});

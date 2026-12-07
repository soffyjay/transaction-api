import { z } from "zod";

export const createTransactionSchema = z.object({
  senderId: z.string().trim().min(1, "Sender ID is required"),
  recipientId: z.string().trim().min(1, "Recipient ID is required"),
  amount: z.number()
    .int("Amount must be a safe integer in the smallest currency unit")
    .positive("Amount must be greater than zero"),
  currency: z.string().regex(/^[A-Z]{3}$/, "Currency must be three uppercase letters"),
}).strict();

import type { z } from "zod";
import type { createTransactionSchema } from "./transaction.schema.ts";

export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;

export interface Transaction extends CreateTransactionInput {
  id: string;
  senderId: string;
  recipientId: string;
  amount: number;
  currency: string;
  status: "pending" | "successful" | "failed";
  createdAt: Date;
  updatedAt: Date;
}

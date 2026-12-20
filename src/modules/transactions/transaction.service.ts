import { randomUUID } from "node:crypto";
import { AppError } from "../../errors/app.errors.ts";
import { transactionRepository } from "./transaction.repository.ts";
import type { CreateTransactionInput, Transaction } from "./transaction.types.ts";

export const transactionService = {
  getAllTransactions(): Transaction[] {
    return transactionRepository.findAll();
  },

  getTransactionById(id: string): Transaction {
    const transaction = transactionRepository.findById(id);

    if (!transaction) {
      throw new AppError(404, "Transaction not found");
    }

    return transaction;
  },

  createTransaction(input: CreateTransactionInput): Transaction {
    const now = new Date();

    const transaction: Transaction = {
      id: randomUUID(),
      senderId: input.senderId,
      recipientId: input.recipientId,
      amount: input.amount,
      currency: input.currency,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    };

    return transactionRepository.create(transaction);
  },
};

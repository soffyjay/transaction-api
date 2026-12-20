import { randomUUID } from "node:crypto";
import { AppError } from "../../errors/app.errors.ts";
import { transactionRepository } from "./transaction.repository.ts";

import type {
  CreateTransactionInput,
  Transaction,
} from "./transaction.types.ts";

export const transactionService = {
  async getAllTransactions(): Promise<Transaction[]> {
    return transactionRepository.findAll();
  },

  async getTransactionById(
    id: string
  ): Promise<Transaction> {
    const transaction =
      await transactionRepository.findById(id);

    if (!transaction) {
      throw new AppError(404, "Transaction not found");
    }

    return transaction;
  },

  async createTransaction(
    input: CreateTransactionInput
  ): Promise<Transaction> {
    const now = new Date();

    const transaction: Transaction = {
      id: randomUUID(),
      ...input,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    };

    return transactionRepository.create(transaction);
  },
};
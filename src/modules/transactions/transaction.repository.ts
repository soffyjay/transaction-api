import type { Transaction } from "./transaction.types.ts";

const transactions: Transaction[] = [];

export const transactionRepository = {
  findAll(): Transaction[] {
    return [...transactions];
  },

  findById(id: string): Transaction | undefined {
    return transactions.find((transaction) => transaction.id === id);
  },

  create(transaction: Transaction): Transaction {
    transactions.push(transaction);

    return transaction;
  },
};

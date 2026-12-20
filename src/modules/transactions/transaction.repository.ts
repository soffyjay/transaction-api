
import { pool } from "../../database/pool.ts";
import type { Transaction } from "./transaction.types.ts";

interface TransactionRow {
  id: string;
  sender_id: string;
  recipient_id: string;
  amount: string;
  currency: string;
  status: Transaction["status"];
  created_at: Date;
  updated_at: Date;
}

function mapTransaction(row: TransactionRow): Transaction {
  return {
    id: row.id,
    senderId: row.sender_id,
    recipientId: row.recipient_id,
    amount: Number(row.amount),
    currency: row.currency,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export const transactionRepository = {
  async findAll(): Promise<Transaction[]> {
    const result = await pool.query<TransactionRow>(
      `SELECT * FROM transactions
       ORDER BY created_at DESC, id DESC`
    );

    return result.rows.map(mapTransaction);
  },

  async findById(
    id: string
  ): Promise<Transaction | undefined> {
    const result = await pool.query<TransactionRow>(
      "SELECT * FROM transactions WHERE id = $1",
      [id]
    );

    const row = result.rows[0];

    return row ? mapTransaction(row) : undefined;
  },

  async create(
    transaction: Transaction
  ): Promise<Transaction> {
    const result = await pool.query<TransactionRow>(
      `INSERT INTO transactions (
        id,
        sender_id,
        recipient_id,
        amount,
        currency,
        status,
        created_at,
        updated_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *`,
      [
        transaction.id,
        transaction.senderId,
        transaction.recipientId,
        transaction.amount,
        transaction.currency,
        transaction.status,
        transaction.createdAt,
        transaction.updatedAt,
      ]
    );

    return mapTransaction(result.rows[0]);
  },
};

import type { Request, Response } from "express";
import { z } from "zod";
import { createTransactionSchema } from "./transaction.schema.ts";
import { transactionService } from "./transaction.service.ts";

export const getTransactions = async (
  _req: Request,
  res: Response
) => {
  const transactions =
    await transactionService.getAllTransactions();

  res.status(200).json(transactions);
};

export const createTransaction = async (
  req: Request,
  res: Response
) => {
  const input = createTransactionSchema.parse(req.body);

  const transaction =
    await transactionService.createTransaction(input);

  res.status(201).json(transaction);
};

export const getTransactionById = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  const id = z.uuid().parse(req.params.id);

  const transaction =
    await transactionService.getTransactionById(id);

  res.status(200).json(transaction);
};
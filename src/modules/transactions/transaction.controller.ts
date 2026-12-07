import type { Request, Response, NextFunction } from "express";
import { createTransactionSchema } from "./transaction.schema.ts";
import { transactionService } from "./transaction.service.ts";

export const getTransactions = (_req: Request, res: Response) => {
  res.status(200).json(transactionService.getAllTransactions());
};

export const createTransaction = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const input = createTransactionSchema.parse(req.body);
    const transaction = transactionService.createTransaction(input);

    res.status(201).json(transaction);
  } catch (error) {
    next(error);
  }
};

export const getTransactionById = (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const transaction = transactionService.getTransactionById(req.params.id);

    res.status(200).json(transaction);
  } catch (error) {
    next(error);
  }
};

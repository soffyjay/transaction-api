import { Router } from "express";
import {
  getTransactions,
  createTransaction,
  getTransactionById,
} from "./transaction.controller.ts";

const router = Router();

router.get("/", getTransactions);
router.post("/", createTransaction);
router.get("/:id", getTransactionById);

export default router;

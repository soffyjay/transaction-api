import express from "express";
import { errorHandler } from "./middleware/error.middleware.ts";
import { logger } from "./middleware/logger.middleware.ts";
import transactionRoutes from "./modules/transactions/transaction.routes.ts";

const app = express();

app.use(logger);
app.use(express.json());

app.get("/hello", (_req, res) => {
  res.json({ message: "Hello, World!" });
});

app.get("/users", (_req, res) => {
  res.json([
    { id: 1, name: "Sarah" },
    { id: 2, name: "David" },
  ]);
});

app.use("/api/transactions", transactionRoutes);
app.use("/api", (_req, res) => {
  res.status(404).json({ message: "Route not found" });
});
app.use(errorHandler);

export default app;

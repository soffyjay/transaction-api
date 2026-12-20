import { STATUS_CODES } from "node:http";
import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "../errors/app.errors.ts";

export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof URIError && "status" in error && error.status === 400) {
    res.status(400).json({ message: "Invalid URL encoding" });
    return;
  }

  if (error instanceof ZodError) {
    res.status(400).json({ message: "Invalid transaction input", issues: error.issues });
    return;
  }

  if (error instanceof AppError) {
    res.status(error.statusCode).json({ message: error.message });
    return;
  }

  if (
    error instanceof Error &&
    "status" in error &&
    typeof error.status === "number" &&
    error.status >= 400 &&
    error.status < 500 &&
    "expose" in error &&
    error.expose === true
  ) {
    const message = "type" in error && error.type === "entity.parse.failed"
      ? "Malformed JSON request body"
      : STATUS_CODES[error.status] ?? "Invalid request";

    res.status(error.status).json({ message });
    return;
  }

  console.error(error);
  res.status(500).json({ message: "Internal server error" });
};

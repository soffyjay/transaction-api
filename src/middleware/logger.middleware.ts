import {
  Request,
  Response,
  NextFunction,
} from "express";

//middleware rejects requests and returns the code
export const logger = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.log(
    `${req.method} ${req.path}`
  );

  next();
};
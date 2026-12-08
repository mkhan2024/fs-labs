import { getAuth } from "@clerk/express";
import type { Request, Response, NextFunction } from "express";

function requireApiAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json({
      message: "You must be logged in.",
    });
    return;
  }

  next();
}

export default requireApiAuth;
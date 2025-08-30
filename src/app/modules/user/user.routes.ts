import { NextFunction, Request, Response, Router } from "express";
import { userController } from "./user.controller";
import AppError from "../../errorHelpers/AppError";
import jwt, { JwtPayload } from "jsonwebtoken";
import { Role } from "./user.interface";
import { validateRequest } from "../../utils/validateRequest";
import { createUserZodSchema } from "./user.validate";

const routes = Router();

routes.post(
  "/register",
  validateRequest(createUserZodSchema),
  userController.createUser
);
routes.get(
  "/all-users",
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const accessToken = req.headers.authorization;

      if (!accessToken) {
        throw new AppError(403, "Access token is required");
      }

      const verifiedToken = jwt.verify(accessToken, "secret");

      console.log(verifiedToken);

      if ((verifiedToken as JwtPayload).role === Role.ADMIN) {
        throw new AppError(403, "You are not authorized");
      }

      next();
    } catch (error) {
      next(error);
    }
  },
  userController.getAllUser
);

export const userRoutes = routes;

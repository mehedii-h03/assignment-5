import { Router } from "express";
import { authController } from "./auth.controller";

const routes = Router();

routes.post("/login", authController.credentialsLogin );

export const authRoutes = routes;

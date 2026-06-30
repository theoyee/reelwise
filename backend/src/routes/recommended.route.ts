import { Router } from "express"
import { recommendedMovies } from "../controllers/recommended.controller.ts";

export const recommendRouter = Router();

recommendRouter.post('/', recommendedMovies);
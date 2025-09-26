import { Router } from "express";
import { getDailyNews } from "../controllers/news.controller";

const router = Router();

router.get("/daily", getDailyNews);

export default router;

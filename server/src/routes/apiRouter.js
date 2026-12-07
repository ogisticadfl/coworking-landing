import { Router } from "express";
import { getAllPlans } from "../controllers/plansController.js";

const router = Router();

router.get("/plans", getAllPlans);

export default router;

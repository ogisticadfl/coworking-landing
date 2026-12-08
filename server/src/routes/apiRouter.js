import { Router } from "express";
import { getAllPlans } from "../controllers/plansController.js";
import { saveData } from "../controllers/requestsController.js";

const router = Router();

router.get("/plans", getAllPlans);
router.post("/requests", saveData)


export default router;

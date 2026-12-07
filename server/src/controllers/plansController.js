import { getPlans } from "../service/plansService.js";

export async function getAllPlans(req, res) {
  const plans = await getPlans();

    if (!plans) {
      res.status(404).json({ message: "No any plans" });
    }
  res.json(plans);
}

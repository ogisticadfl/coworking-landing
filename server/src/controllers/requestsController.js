import { saveRequest } from "../service/requestsService.js";
import { getPlans } from "../service/plansService.js";

export async function saveData(req, res) {
  const data = (await req.body) || {};

  const { name, telephone, plan_id } = data;

  if (typeof name !== "string" || !name.trim() || name.trim().length === 0) {
   return  res.status(400).json({ message: "User name is required!" });
  }
  const cleanTelephone =
    typeof telephone === "string" ? telephone.replace(/[\s()-]/g, "") : "";

  if (/^0\d{9}$/.test(cleanTelephone)) {
    cleanTelephone = `+38${cleanTelephone}`;
  }

  if (!/^\+380\d{9}$/.test(cleanTelephone)) {
    return res.status(400).json({
      message: "Phone format must be +380XXXXXXXXX",
    });
  }

  const plans = await getPlans();

  const existPlan = ["number", "string"].includes(typeof plan_id)
    ? plans.find((item) => String(item.id) === String(plan_id))
    : undefined;

  if (!existPlan) {
    return res.status(400).json({
      message: "Invalid plan",
    });
  }

  const newRequest = await saveRequest(
    {
        name: name.trim(),
        telephone: cleanTelephone,
        plan_id: existPlan.id
    }
  )

  res.status(200).json(newRequest);
}

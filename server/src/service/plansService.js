import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const plansPath = path.join(dirname, "../data/plans.json");

export async function getPlans() {
  const plans = await readFile(plansPath, "utf-8");
  return JSON.parse(plans);
}
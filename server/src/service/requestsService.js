import { readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const requestsPath = path.join(dirname, "../data/requests.json");

async function readRequests() {
  try {
    const text = await readFile(requestsPath, "utf-8");
    return JSON.parse(text);
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

export async function saveRequest(request) {
  const requests = await readRequests();

  const newRequest = {
    id: Date.now(),
    ...request,
    createdAt: new Date().toISOString(),
  };

  requests.push(newRequest);
  await writeFile(requestsPath, JSON.stringify(requests, null, 2));

  return newRequest;
}
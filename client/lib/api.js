let response;

export async function api(path, options = {}) {
  try {
    response = await fetch(`/api${path}`, { ...options, cache: "no-store" });
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }

    throw new Error("No server connection ");
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Sever not available");
  }
  if (data === null) {
    throw new Error("Server reurned no exist data");
  }

  return data;
}

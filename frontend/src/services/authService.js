const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

async function post(path, body) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.message || "Request failed. Please try again.");
  }

  return result;
}

export function loginUser(email, password) {
  return post("/api/auth/login", { email, password });
}

export function registerUser(name, email, password) {
  return post("/api/auth/register", { name, email, password });
}
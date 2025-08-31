export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function authHeaders(token?: string) {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiGet(path: string, token?: string) {
  const res = await fetch(`${API_URL}/api${path}`, { headers: { ...authHeaders(token) } });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function apiPost(path: string, body: any, token?: string) {
  const res = await fetch(`${API_URL}/api${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders(token) },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function login(email: string, password: string) {
  return apiPost("/auth/login", { email, password });
}

export async function getClasses(token: string) {
  return apiGet("/classes", token);
}

export async function getTests(token: string) {
  return apiGet("/tests", token);
}

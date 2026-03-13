import type { Item, ItemCreate, ItemUpdate } from "../types";

const BASE = "/api";

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${url}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`HTTP ${res.status}: ${body}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = {
  list: (skip = 0, limit = 100) =>
    request<Item[]>(`/items?skip=${skip}&limit=${limit}`),

  get: (id: number) => request<Item>(`/items/${id}`),

  create: (data: ItemCreate) =>
    request<Item>("/items", { method: "POST", body: JSON.stringify(data) }),

  update: (id: number, data: ItemUpdate) =>
    request<Item>(`/items/${id}`, { method: "PUT", body: JSON.stringify(data) }),

  delete: (id: number) =>
    request<void>(`/items/${id}`, { method: "DELETE" }),
};

import { useCallback, useEffect, useState } from "react";
import { api } from "./api/client";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";
import type { Item, ItemCreate, ItemUpdate } from "./types";

export default function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const data = await api.list();
      setItems(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load items");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleCreate(data: ItemCreate) {
    await api.create(data);
    await load();
  }

  async function handleUpdate(id: number, data: ItemUpdate) {
    await api.update(id, data);
    await load();
  }

  async function handleDelete(id: number) {
    await api.delete(id);
    await load();
  }

  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 1rem" }}>
      <h1 style={{ marginBottom: "1.5rem" }}>Items</h1>

      {error && (
        <p style={{ color: "#d32f2f", marginBottom: "1rem" }}>{error}</p>
      )}

      <ItemForm onSubmit={handleCreate} />
      <ItemList items={items} onUpdate={handleUpdate} onDelete={handleDelete} />
    </main>
  );
}

import { useState } from "react";
import type { Item, ItemUpdate } from "../types";

interface Props {
  items: Item[];
  onUpdate: (id: number, data: ItemUpdate) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

export default function ItemList({ items, onUpdate, onDelete }: Props) {
  if (items.length === 0) {
    return <p style={{ color: "#888" }}>No items yet. Add one above.</p>;
  }

  return (
    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      {items.map((item) => (
        <ItemRow key={item.id} item={item} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </ul>
  );
}

function ItemRow({ item, onUpdate, onDelete }: Props & { item: Item }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(item.title);
  const [description, setDescription] = useState(item.description ?? "");

  async function handleToggle() {
    await onUpdate(item.id, { completed: !item.completed });
  }

  async function handleSave() {
    await onUpdate(item.id, { title: title.trim(), description: description.trim() || null });
    setEditing(false);
  }

  async function handleDelete() {
    await onDelete(item.id);
  }

  if (editing) {
    return (
      <li
        style={{
          background: "#fff",
          padding: "0.75rem",
          borderRadius: 6,
          border: "1px solid #ddd",
          display: "flex",
          gap: "0.5rem",
          flexWrap: "wrap",
        }}
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ flex: "1 1 150px", padding: "0.4rem", border: "1px solid #ccc", borderRadius: 4 }}
        />
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ flex: "1 1 150px", padding: "0.4rem", border: "1px solid #ccc", borderRadius: 4 }}
        />
        <button onClick={handleSave} style={{ padding: "0.4rem 0.8rem", background: "#388e3c", color: "#fff", border: "none", borderRadius: 4 }}>
          Save
        </button>
        <button onClick={() => setEditing(false)} style={{ padding: "0.4rem 0.8rem", background: "#888", color: "#fff", border: "none", borderRadius: 4 }}>
          Cancel
        </button>
      </li>
    );
  }

  return (
    <li
      style={{
        background: "#fff",
        padding: "0.75rem",
        borderRadius: 6,
        border: "1px solid #ddd",
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
      }}
    >
      <input type="checkbox" checked={item.completed} onChange={handleToggle} />
      <div style={{ flex: 1 }}>
        <span style={{ textDecoration: item.completed ? "line-through" : "none", fontWeight: 600 }}>
          {item.title}
        </span>
        {item.description && (
          <p style={{ fontSize: "0.85rem", color: "#666", marginTop: "0.25rem" }}>
            {item.description}
          </p>
        )}
      </div>
      <button onClick={() => { setEditing(true); setTitle(item.title); setDescription(item.description ?? ""); }} style={{ padding: "0.3rem 0.6rem", background: "#1976d2", color: "#fff", border: "none", borderRadius: 4, fontSize: "0.85rem" }}>
        Edit
      </button>
      <button onClick={handleDelete} style={{ padding: "0.3rem 0.6rem", background: "#d32f2f", color: "#fff", border: "none", borderRadius: 4, fontSize: "0.85rem" }}>
        Delete
      </button>
    </li>
  );
}

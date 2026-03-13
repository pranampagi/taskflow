import { type FormEvent, useState } from "react";
import type { ItemCreate } from "../types";

interface Props {
  onSubmit: (data: ItemCreate) => Promise<void>;
}

export default function ItemForm({ onSubmit }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    await onSubmit({ title: title.trim(), description: description.trim() || null });
    setTitle("");
    setDescription("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        gap: "0.5rem",
        marginBottom: "1.5rem",
        flexWrap: "wrap",
      }}
    >
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        style={{
          flex: "1 1 200px",
          padding: "0.5rem",
          border: "1px solid #ccc",
          borderRadius: 4,
        }}
      />
      <input
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{
          flex: "1 1 200px",
          padding: "0.5rem",
          border: "1px solid #ccc",
          borderRadius: 4,
        }}
      />
      <button
        type="submit"
        style={{
          padding: "0.5rem 1rem",
          background: "#1976d2",
          color: "#fff",
          border: "none",
          borderRadius: 4,
        }}
      >
        Add
      </button>
    </form>
  );
}

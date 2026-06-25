"use client";

import { useState } from "react";
import { Item } from "@/models/item.model";
import { useTodo } from "@/context/todo.context";

interface UpdateTodoFormProps {
  todo: Item;
  onCancel: () => void;
  onSuccess: () => void;
}

export function UpdateTodoForm({ todo, onCancel, onSuccess }: UpdateTodoFormProps) {
  const { updateTodo } = useTodo();
  const [name, setName] = useState(todo.name);
  const [description, setDescription] = useState(todo.description);
  const [error, setError] = useState("");
    
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Le nom est requis.");
      return;
    }
    updateTodo(todo.id, name.trim(), description.trim());
    onSuccess();
  }

  return (
    <form onSubmit={handleSubmit} className="add-form">
      <h3 className="form-title">Modifier la tâche</h3>

      {error && <p className="form-error">{error}</p>}

      <div className="form-group">
        <label htmlFor="update-name">Nom *</label>
        <input
          id="update-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="update-desc">Description</label>
        <textarea
          id="update-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
      </div>

      <div className="form-row">
        <button type="button" className="cancel-btn" onClick={onCancel}>
          Annuler
        </button>
        <button type="submit" className="submit-btn">
          Enregistrer
        </button>
      </div>
    </form>
  );
}
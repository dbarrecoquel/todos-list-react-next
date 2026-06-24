"use client";

import { useTodo } from "@/context/todo.context";

export function TodoDetail() {
  const { selectedTodo } = useTodo();

  if (!selectedTodo) {
    return (
      <div className="detail-panel empty">
        <p>Cliquez sur une tâche pour voir son détail.</p>
      </div>
    );
  }

  return (
    <div className="detail-panel">
      <h2 className="detail-title">{selectedTodo.name}</h2>
      <p className="detail-id">#{selectedTodo.id}</p>
      <p className="detail-description">{selectedTodo.description}</p>
    </div>
  );
}
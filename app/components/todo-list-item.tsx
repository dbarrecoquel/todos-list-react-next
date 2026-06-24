"use client";

import { Item } from "@/models/item.model";
import { useTodo } from "@/context/todo.context";

export function TodoListItem({ item }: { item: Item }) {
  const { selectedTodo, selectTodo, deleteTodo } = useTodo();
  const isSelected = selectedTodo?.id === item.id;

  return (
    <li
      onClick={() => selectTodo(isSelected ? null : item)}
      className={`todo-item ${isSelected ? "selected" : ""}`}
    >
      <span className="todo-name">{item.name}</span>
      <button
        className="delete-btn"
        onClick={(e) => {
          e.stopPropagation();
          deleteTodo(item.id);
        }}
        aria-label={`Supprimer "${item.name}"`}
      >
        ✕
      </button>
    </li>
  );
}
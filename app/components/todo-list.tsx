"use client";

import { useTodo } from "@/context/todo.context";
import { TodoListItem } from "./todo-list-item";

export function TodoList() {
  const { todos, hydrated } = useTodo();

  if (!hydrated) {
    return <p className="empty-state">Chargement…</p>;
  }

  if (todos.length === 0) {
    return <p className="empty-state">Aucune tâche. Ajoutez-en une ci-dessous !</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoListItem key={todo.id} item={todo} />
      ))}
    </ul>
  );
}
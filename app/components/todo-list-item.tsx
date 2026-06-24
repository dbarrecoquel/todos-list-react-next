"use client";

import { Item } from "@/models/item.model";
import { useTodo } from "@/context/todo.context";
import Link from 'next/link';
export function TodoListItem({ item }: { item: Item }) {
  const {  deleteTodo } = useTodo();
  
  return (
    <li className="todo-item">
       <Link href={`/todos/${item.id}`} className="todo-link">
            <span className="todo-name">{item.name}</span>
        </Link>
      <button
        className="delete-btn"
        onClick={() => {
          deleteTodo(item.id);
        }}
        aria-label={`Supprimer "${item.name}"`}
      >
        ✕
      </button>
    </li>
  );
}
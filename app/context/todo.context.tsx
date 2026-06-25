"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Item } from "@/models/item.model";

const INITIAL_TODOS: Item[] = [
  { id: 1, name: "Faire les courses", description: "Acheter des pommes, du pain et du lait" },
  { id: 2, name: "Appeler le médecin", description: "Prendre un rendez-vous pour la semaine prochaine" },
  { id: 3, name: "Lire un livre", description: "Finir le chapitre 5 de Clean Code" },
];

const STORAGE_KEY = "todos";

interface TodoContextType {
  todos: Item[];
  hydrated: boolean;
  addTodo: (name: string, description: string) => void;
  updateTodo: (id: number, name: string, description: string) => void;
  deleteTodo: (id: number) => void;
  getTodoById: (id: number) => Item | undefined;
}

const TodoContext = createContext<TodoContextType | null>(null);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Item[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Lecture localStorage uniquement côté client, après le premier render
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    setTodos(stored ? JSON.parse(stored) : INITIAL_TODOS);
    setHydrated(true);
  }, []);

  // Persist à chaque mutation, mais seulement après hydratation
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos, hydrated]);

  function addTodo(name: string, description: string) {
    setTodos((prev) => [...prev, { id: Date.now(), name, description }]);
  }

  function updateTodo(id: number, name: string, description: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, name, description } : t))
    );
  }

  function deleteTodo(id: number) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function getTodoById(id: number) {
    return todos.find((t) => t.id === id);
  }

  return (
    <TodoContext.Provider value={{ todos, hydrated, addTodo, updateTodo, deleteTodo, getTodoById }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("useTodo must be used inside TodoProvider");
  return ctx;
}
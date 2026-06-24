"use client";
import { createContext, useContext, useState,useEffect, ReactNode } from "react";
import { Item } from "@/models/item.model";

const INITIAL_TODOS: Item[] = [
  { id: 1, name: "Faire les courses", description: "Acheter des pommes, du pain et du lait" },
  { id: 2, name: "Appeler le médecin", description: "Prendre un rendez-vous pour la semaine prochaine" },
  { id: 3, name: "Lire un livre", description: "Finir le chapitre 5 de Clean Code" },
];

interface TodoContextType {
    todos : Item[];
    addTodo : (name : string, description : string) => void;
    deleteTodo : (id : number) => void;
    getTodoById: (id : number) => Item | undefined;
}
const STORAGE_KEY = "todos";
/**
 * Plutôt que de faire remonter l'état avec des props, tout l'état (todos, selectedTodo) vit dans un Context. Chaque composant consomme ce dont il a besoin via useTodo() 
 */

const TodoContext = createContext<TodoContextType | null>(null);

export function TodoProvider({children} : {children : ReactNode}){
    const [todos, setTodos] = useState<Item[]>(INITIAL_TODOS);
      // Hydrate depuis localStorage au montage
    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        setTodos(stored ? JSON.parse(stored) : INITIAL_TODOS);
    }, []);
     
    function save(next: Item[]) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setTodos(next);
    }

    function addTodo(name: string, description: string) {
        const stored = localStorage.getItem(STORAGE_KEY);
        const current: Item[] = stored ? JSON.parse(stored) : [];
        save([...current, { id: Date.now(), name, description }]);
    }

    function deleteTodo(id : number){
        setTodos((prev) => prev.filter((t) => t.id !== id));
    }
    function getTodoById(id : number){
        return todos.find(t => t.id === id);
    }
      return (
        <TodoContext.Provider value={{ todos, getTodoById, addTodo, deleteTodo }}>
        {children}
        </TodoContext.Provider>
    );

}
export function useTodo() {
    const context = useContext(TodoContext);
    if (!context) {
        throw new Error("useTodo must be used within a TodoProvider");
    }
    return context;
}
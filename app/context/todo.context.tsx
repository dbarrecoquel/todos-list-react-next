"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { Item } from "@/models/item.model";

const INITIAL_TODOS: Item[] = [
  { id: 1, name: "Faire les courses", description: "Acheter des pommes, du pain et du lait" },
  { id: 2, name: "Appeler le médecin", description: "Prendre un rendez-vous pour la semaine prochaine" },
  { id: 3, name: "Lire un livre", description: "Finir le chapitre 5 de Clean Code" },
];

interface TodoContextType {
    todos : Item[];
    selectedTodo : Item | null;
    selectTodo : (todo : Item | null) => void;
    addTodo : (name : string, description : string) => void;
    deleteTodo : (id : number) => void;
}

/**
 * Plutôt que de faire remonter l'état avec des props, tout l'état (todos, selectedTodo) vit dans un Context. Chaque composant consomme ce dont il a besoin via useTodo() 
 */

const TodoContext = createContext<TodoContextType | null>(null);

export function TodoProvider({children} : {children : ReactNode}){
    const [todos, setTodos] = useState<Item[]>(INITIAL_TODOS);
    const [selectedTodo, setSelectedTodo] = useState<Item | null>(null);

    function selectTodo(todo : Item | null){
        setSelectedTodo(todo);
    }
    function addTodo(name : string, description: string){
        const newTodo: Item = {
            id : Date.now(),
            name,
            description
        }
        setTodos((prev)=> [...prev, newTodo]);
    }
    function deleteTodo(id : number){
        setTodos((prev) => prev.filter((t) => t.id !== id));
        if (selectedTodo?.id === id) setSelectedTodo(null);
    }
      return (
        <TodoContext.Provider value={{ todos, selectedTodo, selectTodo, addTodo, deleteTodo }}>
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
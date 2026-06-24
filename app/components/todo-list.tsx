"use client";
import { TodoListItem } from "./todo-list-item";
import { useTodo } from "@/context/todo.context";

export function TodoList(){

    const {todos} = useTodo();

    if (todos.length === 0){
        return (
            <p className="empty-state">Aucune tâche, ajouter en une ci-dessous</p>
        )
    }

    return (
        <ul>
            {todos.map((todo)=>(
                <TodoListItem key={todo.id} item={todo}></TodoListItem>
            ))}
        </ul>
    )

}
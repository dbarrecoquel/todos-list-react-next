"use client";

import { useParams, useRouter } from "next/navigation";
import { TodoProvider, useTodo } from "@/context/todo.context";

function TodoDetailContent(){

    const params = useParams();
    const router = useRouter();
    const {getTodoById, deleteTodo} = useTodo();

    const id = Number(params.id);
    const todo = getTodoById(id);

    if (!todo){
        return (
            <main className="app-layout">
                <p className="empty-state">Tâche introuvable</p>
                <button className="back-btn" onClick={()=> router.push("/")}>
                  Retour
                </button>
            </main>
        )
    }
    function handleDelete(){

        deleteTodo(todo!.id)
        router.push("/");
    }
    return (
        <main className="app-layout">
            <button className="back-btn" onClick={() => router.back()}>
                Retour
            </button>
 
            <div className="detail-card">
                <p className="detail-id">#{todo.id}</p>
                <h1 className="detail-title">{todo.name}</h1>
                <p className="detail-description">{todo.description}</p>
        
                <div className="detail-actions">
                    <button className="danger-btn" onClick={handleDelete}>
                        Supprimer cette tâche
                    </button>
                </div>
            </div>

        </main>
    )
}
export default function TodoDetailPage(){

    return (
        <TodoProvider>
            <TodoDetailContent/>
        </TodoProvider>
    )

}
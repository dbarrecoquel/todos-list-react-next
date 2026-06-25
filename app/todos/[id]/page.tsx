"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { TodoProvider, useTodo } from "@/context/todo.context";
import { UpdateTodoForm } from "@/components/update-todo-form";

function TodoDetailContent() {
  const params = useParams();
  const router = useRouter();
  const { getTodoById, deleteTodo, hydrated } = useTodo();
  const [isEditing, setIsEditing] = useState(false);

  const id = Number(params.id);

  if (!hydrated) {
    return (
      <main className="app-layout">
        <p className="empty-state">Chargement…</p>
      </main>
    );
  }

  const todo = getTodoById(id);

  if (!todo) {
    return (
      <main className="app-layout">
        <p className="empty-state">Tâche introuvable.</p>
        <button className="back-btn" onClick={() => router.push("/")}>← Retour</button>
      </main>
    );
  }

  function handleDelete() {
    deleteTodo(todo!.id);
    router.push("/");
  }

  return (
    <main className="app-layout">
      <button className="back-btn" onClick={() => router.back()}>← Retour</button>

      <div className="detail-card">
        <p className="detail-id">#{todo.id}</p>
        <h1 className="detail-title">{todo.name}</h1>
        <p className="detail-description">{todo.description}</p>

        <div className="detail-actions">
          <button className="edit-btn" onClick={() => setIsEditing(true)}>Modifier</button>
          <button className="danger-btn" onClick={handleDelete}>Supprimer</button>
        </div>
      </div>

      {isEditing && (
        <div className="edit-section">
          <UpdateTodoForm
            todo={todo}
            onCancel={() => setIsEditing(false)}
            onSuccess={() => setIsEditing(false)}
          />
        </div>
      )}
    </main>
  );
}

export default function TodoDetailPage() {
  return (
    <TodoProvider>
      <TodoDetailContent />
    </TodoProvider>
  );
}
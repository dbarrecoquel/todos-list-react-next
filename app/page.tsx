import { TodoProvider } from "@/context/todo.context";
import { TodoList } from "@/components/todo-list";
import { TodoDetail } from "@/components/todo-detail";
import { AddTodoForm } from "@/components/add-todo-form";

export default function Home() {
  return (
    <TodoProvider>
      <main className="app-layout">
        <h1 className="app-title">Mes tâches</h1>

        <div className="content-grid">
          {/* Colonne gauche : liste + formulaire */}
          <section className="left-panel">
            <TodoList />
            <AddTodoForm />
          </section>

          {/* Colonne droite : détail */}
          <section className="right-panel">
            <TodoDetail />
          </section>
        </div>
      </main>
    </TodoProvider>
  );
}
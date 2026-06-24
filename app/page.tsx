import { TodoProvider } from "@/context/todo.context";
import { TodoList } from "@/components/todo-list";
import { AddTodoForm } from "@/components/add-todo-form";

export default function Home() {
  return (
    <TodoProvider>
      <main className="app-layout">
        <h1 className="app-title">Mes tâches</h1>

        <div className="home-grid">
          <section>
            <TodoList /> 
          </section>
          <section>
             <AddTodoForm />
          </section>
          
        </div>
      </main>
    </TodoProvider>
  );
}
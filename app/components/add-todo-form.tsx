"use client";
import { useState } from "react";
import { useTodo } from "@/context/todo.context";

export function AddTodoForm(){
    const {addTodo} = useTodo();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    
    function handleSubmit(e : React.FormEvent){
        e.preventDefault();
        if (!name.trim()){
            setError('le nom est requis');
            return;
        }
    
    addTodo(name.trim(), description.trim());
    setName('');
    setDescription('');
    setError('');
    }   
    return (
        <form onSubmit={handleSubmit} className="add-form">

            <h3>Nouvelle tâche</h3>
            {error && <p className="form-error">{error}</p>}
            <div className="form-group">
            <label htmlFor="todo-name">Nom *</label>
                <input
                id="todo-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex : Faire les courses"
                />
            </div>
 
            <div className="form-group">
                <label htmlFor="todo-desc">Description</label>
                <textarea
                id="todo-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Détails optionnels…"
                rows={3}
                />
            </div>
        
            <button type="submit" className="submit-btn">
                Ajouter
            </button>

        </form>
    )

}
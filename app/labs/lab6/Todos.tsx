"use client";

import { useState } from "react";
import * as client from "./client";
import type { Todo } from "./client";

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");

  const findAllTodos = async () => {
    setTodos(await client.findAllTodos());
  };

  const findCompletedTodos = async () => {
    setTodos(await client.findCompletedTodos());
  };

  const createTodo = async () => {
    await client.createTodo({ title });
    await findAllTodos();
  };

  const updateTodo = async (todo: Todo) => {
    await client.updateTodo(todo);
    await findAllTodos();
  };

  const deleteTodo = async (todo: Todo) => {
    await client.deleteTodo(todo._id);
    await findAllTodos();
  };

  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <div className="flex gap-2">
        <button type="button" onClick={findAllTodos} className="rounded border px-3 py-1">
          Find all
        </button>
        <button type="button" onClick={findCompletedTodos} className="rounded border px-3 py-1">
          Find completed
        </button>
        <button type="button" onClick={createTodo} className="rounded border px-3 py-1">
          Create
        </button>
      </div>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="mt-2 rounded border px-2 py-1"
      />
      <ul>
        {todos.map((todo) => (
          <li key={todo._id} className="flex items-center gap-2 border-b py-1">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={(e) => updateTodo({ ...todo, completed: e.target.checked })}
            />
            <span>{todo.title}</span>
            <button type="button" onClick={() => deleteTodo(todo)} className="rounded bg-red-600 px-2 text-white">
              Delete
            </button>
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}

import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  };

  return (
    <div className="container">
      <h1>Mi To-Do List</h1>
      <TodoForm addTask={addTask} />
      <TodoList tasks={tasks} />
    </div>
  );
}

export default App;
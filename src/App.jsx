import { useState, useEffect } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import Filter from "./components/Filter";



function App() {
  // État des tâches
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");
  return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [filter, setFilter] = useState("all");

  // Ajouter une tâche
  const addTask = (title) => {
    const newTask = {
      id: Date.now(), 
      title,
      completed: false
    };
    setTasks([newTask, ...tasks]);
  };

  // Supprimer une tâche
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Marquer comme terminée / inverser
  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div>
      <h1>Productivity Dashboard</h1>

      {/* 🔹 Input */}
      <TaskInput addTask={addTask} />

      {/* 🔹 👉 ICI tu ajoutes le composant Filter */}
      <Filter setFilter={setFilter} />

      {/* 🔹 👉 Utilise filteredTasks */}
      <TaskList
        tasks={filteredTasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />
    </div>
  );
}
export default App;
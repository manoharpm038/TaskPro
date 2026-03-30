
import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ProgressTracker from "./components/ProgressTracker";
import "./Style.css";

export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  const updateTask = (updatedTask, index) => {
    setTasks((prev) => prev.map((task, i) => (i === index ? updatedTask : task)));
  };

  const deleteTask = (index) => {
    setTasks((prev) => prev.filter((_, i) => i !== index));
  };

  const clearTasks = () => setTasks([]);

  return (
    <div className="App">
      <header className="page-header">
        <h1 className="page-title">TaskPro</h1>
        <p className="page-subtitle">Your simple task manager!</p>
      </header>

      <ProgressTracker tasks={tasks} />

      <div className="content-grid">
        <section className="form-panel">
          <TaskForm addTask={addTask} />
        </section>

        <section className="card list-card">
          <div className="list-header">
            <span>ACTIVE</span>
            <span className="list-count">
              {tasks.length === 0
                ? "0 open"
                : `${tasks.filter((t) => !t.completed).length} open`}
            </span>
          </div>

          {tasks.length === 0 ? (
            <div className="empty-panel">
              <p>No tasks yet. Add one to get started.</p>
            </div>
          ) : (
            <>
              <TaskList tasks={tasks} updateTask={updateTask} deleteTask={deleteTask} />
              <button className="clear-btn" onClick={clearTasks}>
                Clear all tasks
              </button>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
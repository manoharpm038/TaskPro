import { useState } from "react";

export default function TaskForm({ addTask }) {
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");

  const handlesubmit = (e) => {
    e.preventDefault();
    addTask({
      text: task,
      description: description,
      priority: "normal",
      category: "business",
      completed: false,
      createdAt: new Date().toISOString(),
    });

    setTask("");
    setDescription("");
  };

  return (
    <form onSubmit={handlesubmit} className="task-form">
      <div className="field-stack">
        <label className="field-label" htmlFor="task-title">
          TASK TITLE
        </label>
        <input
          id="task-title"
          type="text"
          placeholder="What needs to be done?"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="text-input"
          required
        />
      </div>

      <div className="field-stack">
        <label className="field-label" htmlFor="task-description">
          DESCRIPTION (OPTIONAL)
        </label>
        <textarea
          id="task-description"
          placeholder="Add more details..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="text-area"
          rows="5"
        />
      </div>

      <button type="submit" className="primary-btn">
        Add Task
      </button>
    </form>
  );
}
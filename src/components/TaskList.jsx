export default function TaskList({ tasks, updateTask, deleteTask }) {
  const toggleComplete = (index) => {
    const updatedTask = { ...tasks[index], completed: !tasks[index].completed };
    updateTask(updatedTask, index);
  };

  return (
    <ul className="task-list">
      {tasks.map((task, index) => (
        <li key={index} className={`task-row ${task.completed ? "is-complete" : ""}`}>
          <label className="task-checkbox">
            <input type="checkbox" checked={task.completed} onChange={() => toggleComplete(index)} />
            <span className="checkbox-box" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" />
              </svg>
            </span>
          </label>

          <div className="task-body">
            <p className="task-title-text">{task.text}</p>
            {task.description && <p className="task-description-text">{task.description}</p>}
          </div>

          <button type="button" className="delete-inline-btn" onClick={() => deleteTask(index)} aria-label="Delete task">
            ×
          </button>
        </li>
      ))}
    </ul>
  );
}

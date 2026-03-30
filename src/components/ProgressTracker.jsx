export default function ProgressTracker({ tasks }) {
  const completedTasks = tasks.filter((t) => t.completed).length;
  const totalTasks = tasks.length;
  const percentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <section className="progress-card">
      <div className="progress-header">
        <span className="progress-label">PROGRESS</span>
        <span className="progress-percentage">{percentage}%</span>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${percentage}%` }}></div>
      </div>

      <span className="progress-ratio">
        {completedTasks}/{totalTasks}
      </span>
    </section>
  );
}
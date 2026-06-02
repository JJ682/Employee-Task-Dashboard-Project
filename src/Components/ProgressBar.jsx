function ProgressBar({ tasks }) {
  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round(
          (completedTasks / tasks.length) * 100
        );

  return (
    <div className="progress-container">
      <h3>Task Progress: {progress}%</h3>

      <div className="progress">
        <div
          className="fill"
          style={{
            width: `${progress}%`,
          }}
        >
          {progress}%
        </div>
      </div>
    </div>
  );
}

export default ProgressBar;
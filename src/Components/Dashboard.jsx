function Dashboard({ employees, tasks }) {
  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <div className="cards">
      <div className="card">
        <h3>Total Employees</h3>
        <h2>{employees.length}</h2>
      </div>

      <div className="card">
        <h3>Total Tasks</h3>
        <h2>{tasks.length}</h2>
      </div>

      <div className="card">
        <h3>Completed Tasks</h3>
        <h2>{completedTasks}</h2>
      </div>

      <div className="card">
        <h3>Pending Tasks</h3>
        <h2>{tasks.length - completedTasks}</h2>
      </div>
    </div>
  );
}

export default Dashboard;
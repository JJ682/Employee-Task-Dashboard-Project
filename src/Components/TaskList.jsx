import { useState } from "react";

function TaskList({
  tasks,
  setTasks,
  employees,
  department,
  priority,
  status,
}) {
  const [editingTask, setEditingTask] =
    useState(null);

  const deleteTask = (id) => {
    setTasks(
      tasks.filter(
        (task) => task.id !== id
      )
    );
  };

  const markCompleted = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status: "Completed",
            }
          : task
      )
    );
  };

  const updateTask = () => {
    setTasks(
      tasks.map((task) =>
        task.id === editingTask.id
          ? editingTask
          : task
      )
    );

    setEditingTask(null);
  };

  // Filter Tasks
  const filteredTasks = tasks.filter(
    (task) => {
      const employee =
        employees.find(
          (emp) =>
            emp.id ==
            task.employeeId
        );

      const departmentMatch =
        !department ||
        employee?.department ===
          department;

      const priorityMatch =
        !priority ||
        task.priority === priority;

      const statusMatch =
        !status ||
        task.status === status;

      return (
        departmentMatch &&
        priorityMatch &&
        statusMatch
      );
    }
  );

  // Sort High -> Medium -> Low
  const priorityOrder = {
    High: 1,
    Medium: 2,
    Low: 3,
  };

  const sortedTasks =
    filteredTasks.sort(
      (a, b) =>
        priorityOrder[a.priority] -
        priorityOrder[b.priority]
    );

  return (
    <div>
      <h2>Task List</h2>

      {sortedTasks.length === 0 ? (
        <p>No Tasks Found</p>
      ) : (
        sortedTasks.map((task) => {
          const employee =
            employees.find(
              (emp) =>
                emp.id ==
                task.employeeId
            );

          const overdue =
            task.status !==
              "Completed" &&
            new Date(task.dueDate) <
              new Date();

          return (
            <div
              key={task.id}
              className="task-card"
            >
              {editingTask?.id ===
              task.id ? (
                <>
                  <input
                    type="text"
                    value={
                      editingTask.title
                    }
                    onChange={(e) =>
                      setEditingTask({
                        ...editingTask,
                        title:
                          e.target
                            .value,
                      })
                    }
                  />

                  <select
                    value={
                      editingTask.priority
                    }
                    onChange={(e) =>
                      setEditingTask({
                        ...editingTask,
                        priority:
                          e.target
                            .value,
                      })
                    }
                  >
                    <option value="High">
                      High
                    </option>
                    <option value="Medium">
                      Medium
                    </option>
                    <option value="Low">
                      Low
                    </option>
                  </select>

                  <select
                    value={
                      editingTask.status
                    }
                    onChange={(e) =>
                      setEditingTask({
                        ...editingTask,
                        status:
                          e.target
                            .value,
                      })
                    }
                  >
                    <option value="Pending">
                      Pending
                    </option>
                    <option value="Completed">
                      Completed
                    </option>
                  </select>

                  <input
                    type="date"
                    value={
                      editingTask.dueDate
                    }
                    onChange={(e) =>
                      setEditingTask({
                        ...editingTask,
                        dueDate:
                          e.target
                            .value,
                      })
                    }
                  />

                  <button
                    onClick={
                      updateTask
                    }
                  >
                    Save
                  </button>

                  <button
                    onClick={() =>
                      setEditingTask(
                        null
                      )
                    }
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <h4>
                    {task.title}
                  </h4>

                  <p>
                    Employee:
                    {" "}
                    {
                      employee?.name
                    }
                  </p>

                  <p>
                    Department:
                    {" "}
                    {
                      employee?.department
                    }
                  </p>

                  <p>
                    Priority:
                    {" "}
                    {
                      task.priority
                    }
                  </p>

                  <p>
                    Status:
                    {" "}
                    {overdue
                      ? "Overdue"
                      : task.status}
                  </p>

                  <p>
                    Due Date:
                    {" "}
                    {
                      task.dueDate
                    }
                  </p>

                  <button
                    onClick={() =>
                      setEditingTask(
                        task
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      markCompleted(
                        task.id
                      )
                    }
                  >
                    Complete
                  </button>

                  <button
                    onClick={() =>
                      deleteTask(
                        task.id
                      )
                    }
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

export default TaskList;
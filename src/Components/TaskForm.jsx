import { useState } from "react";

function TaskForm({
  employees,
  tasks,
  setTasks,
}) {
  const [task, setTask] = useState({
    employeeId: "",
    title: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !task.employeeId ||
      !task.title ||
      !task.dueDate
    ) {
      alert("Please fill all fields");
      return;
    }

    const newTask = {
      id: Date.now(),
      ...task,
    };

    setTasks([...tasks, newTask]);

    setTask({
      employeeId: "",
      title: "",
      priority: "Medium",
      status: "Pending",
      dueDate: "",
    });
  };

  return (
    <div className="task-form">
      <h2>Assign Task</h2>

      <form onSubmit={handleSubmit}>
        {/* Employee Dropdown */}
        <select
          value={task.employeeId}
          onChange={(e) =>
            setTask({
              ...task,
              employeeId: e.target.value,
            })
          }
        >
          <option value="">
            Select Employee
          </option>

          {employees.map((employee) => (
            <option
              key={employee.id}
              value={employee.id}
            >
              {employee.name}
            </option>
          ))}
        </select>

        {/* Task Title */}
        <input
          type="text"
          placeholder="Task Title"
          value={task.title}
          onChange={(e) =>
            setTask({
              ...task,
              title: e.target.value,
            })
          }
        />

        {/* Priority */}
        <select
          value={task.priority}
          onChange={(e) =>
            setTask({
              ...task,
              priority: e.target.value,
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

        {/* Status */}
        <select
          value={task.status}
          onChange={(e) =>
            setTask({
              ...task,
              status: e.target.value,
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

        {/* Due Date */}
        <input
          type="date"
          value={task.dueDate}
          onChange={(e) =>
            setTask({
              ...task,
              dueDate: e.target.value,
            })
          }
        />

        <button type="submit">
          Assign Task
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
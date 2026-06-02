import { useState, useEffect } from "react";
import DashboardCards from "./Components/Dashboard";
import ProgressBar from "./Components/ProgressBar";
import EmployeeForm from "./Components/EmployeeForm";
import EmployeeList from "./Components/EmployeeList";
import TaskForm from "./Components/TaskForm";
import TaskList from "./Components/TaskList";
import SearchFilter from "./Components/SearchFilter";
import "./App.css";
function App() {
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("");

  // Load Local Storage
  useEffect(() => {
    const savedEmployees =
      JSON.parse(localStorage.getItem("employees")) || [];

    const savedTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];

    setEmployees(savedEmployees);
    setTasks(savedTasks);
  }, []);

  // Save Employees
  useEffect(() => {
    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );
  }, [employees]);

  // Save Tasks
  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  return (
    <div className="container">
      <h1>Employee Task Dashboard</h1>

      <DashboardCards
        employees={employees}
        tasks={tasks}
      />

      <ProgressBar tasks={tasks} />

      <SearchFilter
        search={search}
        setSearch={setSearch}
        department={department}
        setDepartment={setDepartment}
        priority={priority}
        setPriority={setPriority}
        status={status}
        setStatus={setStatus}
      />

      <EmployeeForm
        employees={employees}
        setEmployees={setEmployees}
      />

      <EmployeeList
        employees={employees}
        setEmployees={setEmployees}
        search={search}
      />

      <TaskForm
        employees={employees}
        tasks={tasks}
        setTasks={setTasks}
      />

      <TaskList
        tasks={tasks}
        setTasks={setTasks}
        employees={employees}
        department={department}
        priority={priority}
        status={status}
      />
    </div>
  );
}

export default App;
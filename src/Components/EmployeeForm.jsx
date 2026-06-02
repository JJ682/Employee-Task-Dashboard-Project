import { useState } from "react";

function EmployeeForm({
  employees,
  setEmployees,
}) {
  const [employee, setEmployee] = useState({
    name: "",
    department: "",
    email: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !employee.name ||
      !employee.department ||
      !employee.email
    ) {
      alert("Please fill all fields");
      return;
    }

    const newEmployee = {
      id: Date.now(),
      ...employee,
    };

    setEmployees([
      ...employees,
      newEmployee,
    ]);

    setEmployee({
      name: "",
      department: "",
      email: "",
    });
  };

  return (
    <div className="employee-form">
      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Employee Name"
          value={employee.name}
          onChange={(e) =>
            setEmployee({
              ...employee,
              name: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Department"
          value={employee.department}
          onChange={(e) =>
            setEmployee({
              ...employee,
              department: e.target.value,
            })
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={employee.email}
          onChange={(e) =>
            setEmployee({
              ...employee,
              email: e.target.value,
            })
          }
        />

        <button type="submit">
          Add Employee
        </button>
      </form>
    </div>
  );
}

export default EmployeeForm;
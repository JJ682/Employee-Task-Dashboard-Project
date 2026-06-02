import { useState } from "react";

function EmployeeList({
  employees,
  setEmployees,
  search,
}) {
  const [editingEmployee, setEditingEmployee] =
    useState(null);

  const deleteEmployee = (id) => {
    setEmployees(
      employees.filter(
        (employee) => employee.id !== id
      )
    );
  };

  const updateEmployee = () => {
    setEmployees(
      employees.map((employee) =>
        employee.id === editingEmployee.id
          ? editingEmployee
          : employee
      )
    );

    setEditingEmployee(null);
  };

  const filteredEmployees =
    employees.filter((employee) =>
      employee.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div>
      <h2>Employee List</h2>

      {filteredEmployees.length === 0 ? (
        <p>No Employees Found</p>
      ) : (
        filteredEmployees.map((employee) => (
          <div
            key={employee.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            {editingEmployee?.id ===
            employee.id ? (
              <>
                <input
                  type="text"
                  value={
                    editingEmployee.name
                  }
                  onChange={(e) =>
                    setEditingEmployee({
                      ...editingEmployee,
                      name:
                        e.target.value,
                    })
                  }
                />

                <input
                  type="text"
                  value={
                    editingEmployee.department
                  }
                  onChange={(e) =>
                    setEditingEmployee({
                      ...editingEmployee,
                      department:
                        e.target.value,
                    })
                  }
                />

                <input
                  type="email"
                  value={
                    editingEmployee.email
                  }
                  onChange={(e) =>
                    setEditingEmployee({
                      ...editingEmployee,
                      email:
                        e.target.value,
                    })
                  }
                />

                <button
                  onClick={
                    updateEmployee
                  }
                >
                  Save
                </button>

                <button
                  onClick={() =>
                    setEditingEmployee(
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
                  {employee.name}
                </h4>

                <p>
                  Department:{" "}
                  {
                    employee.department
                  }
                </p>

                <p>
                  Email:{" "}
                  {employee.email}
                </p>

                <button
                  onClick={() =>
                    setEditingEmployee(
                      employee
                    )
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteEmployee(
                      employee.id
                    )
                  }
                >
                  Delete
                </button>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default EmployeeList;
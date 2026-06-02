Employee Task Dashboard

A React-based Employee Task Dashboard application for managing employees and tasks efficiently.

Features
Employee Management
Add Employee
Edit Employee
Delete Employee
List Employees
Search Employee by Name
Task Management
Assign Task
Edit Task
Delete Task
Mark Task as Completed
Overdue Task Detection
Dashboard
Total Employees
Total Tasks
Completed Tasks
Pending Tasks
Progress Bar
Filters
Filter by Department
Filter by Priority
Filter by Status
Priority Sorting (High → Medium → Low)
Data Persistence
Local Storage Support
Technologies Used
React.js
JavaScript (ES6+)
CSS3
Local Storage
Project Structure
src
│
├── components
│   ├── DashboardCards.jsx
│   ├── ProgressBar.jsx
│   ├── EmployeeForm.jsx
│   ├── EmployeeList.jsx
│   ├── TaskForm.jsx
│   ├── TaskList.jsx
│   └── SearchFilter.jsx
│
├── App.jsx
├── App.css
└── main.jsx

Functional Requirements Implemented
Employee Fields
Name
Department
Email
Task Fields
Title
Priority
Status
Due Date
Dashboard Metrics
Total Employees
Total Tasks
Completed Tasks
Pending Tasks
Task Status Logic
Displays "Overdue" if due date has passed and task is not completed
Search & Filters
Employee Name Search
Department Filter
Priority Filter
Status Filter
Sorting
Tasks sorted by:
High Priority
Medium Priority
Low Priority
Progress Calculation

Example:

Total Tasks = 10
Completed Tasks = 7
Progress = 70%

Displayed using a progress bar.
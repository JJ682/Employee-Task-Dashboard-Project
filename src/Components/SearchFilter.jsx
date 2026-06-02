function SearchFilter({
  search,
  setSearch,
  department,
  setDepartment,
  priority,
  setPriority,
  status,
  setStatus,
}) {
  return (
    <div className="search-filter-container">
      <h2>Search & Filters</h2>

      {/* Search Employee */}
      <input
        type="text"
        placeholder="Search Employee Name..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      {/* Department Filter */}
      <select
        value={department}
        onChange={(e) =>
          setDepartment(e.target.value)
        }
      >
        <option value="">
          All Departments
        </option>

        <option value="IT">
          IT
        </option>

        <option value="HR">
          HR
        </option>

        <option value="Sales">
          Sales
        </option>

        <option value="Marketing">
          Marketing
        </option>
      </select>

      {/* Priority Filter */}
      <select
        value={priority}
        onChange={(e) =>
          setPriority(e.target.value)
        }
      >
        <option value="">
          All Priorities
        </option>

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

      {/* Status Filter */}
      <select
        value={status}
        onChange={(e) =>
          setStatus(e.target.value)
        }
      >
        <option value="">
          All Status
        </option>

        <option value="Pending">
          Pending
        </option>

        <option value="Completed">
          Completed
        </option>
      </select>
    </div>
  );
}

export default SearchFilter;
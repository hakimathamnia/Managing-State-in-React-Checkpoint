import React from 'react';

const filters = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

// TaskFilter: buttons to filter the tasks by status, and a select to sort them.
const TaskFilter = ({ status, sortBy, counts, onStatusChange, onSortChange }) => {
  return (
    <div className="toolbar">
      <div className="filters">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={`filter-btn ${status === filter.value ? 'selected' : ''}`}
            aria-pressed={status === filter.value}
            onClick={() => onStatusChange(filter.value)}
          >
            {filter.label} ({counts[filter.value]})
          </button>
        ))}
      </div>

      <label className="sort">
        Sort by
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="priority">Priority</option>
          <option value="dueDate">Due date</option>
        </select>
      </label>
    </div>
  );
};

export default TaskFilter;

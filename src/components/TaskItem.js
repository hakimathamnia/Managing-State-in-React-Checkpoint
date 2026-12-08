import React from 'react';
import TaskForm from './TaskForm';
import { formatDate, getPriority, isOverdue } from '../utils/tasks';

// TaskItem: one task of the list.
// It shows the task details, or the pre-filled form when the task is being edited.
const TaskItem = ({
  task,
  isEditing,
  onToggle,
  onEdit,
  onCancelEdit,
  onUpdate,
  onDelete,
}) => {
  // Edit mode: same form as "Add a new task", filled with the task values
  if (isEditing) {
    return (
      <li className="task editing">
        <TaskForm
          initialTask={task}
          submitLabel="Save changes"
          onSubmit={(values) => onUpdate(task.id, values)}
          onCancel={onCancelEdit}
        />
      </li>
    );
  }

  const overdue = isOverdue(task);

  return (
    <li className={`task priority-${task.priority} ${task.completed ? 'completed' : 'active'}`}>
      <input
        type="checkbox"
        className="task-check"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.name}" as ${task.completed ? 'active' : 'completed'}`}
      />

      {/* Click on the task to edit it */}
      <button
        type="button"
        className="task-content"
        onClick={() => onEdit(task.id)}
        title="Click to edit this task"
      >
        <span className="task-name">{task.name}</span>
        <span className="task-description">{task.description}</span>
        <span className="task-infos">
          {task.completed && <span className="badge badge-done">Completed</span>}
          <span className={`badge badge-${task.priority}`}>{getPriority(task).label} priority</span>
          {task.dueDate && (
            <span className={`badge ${overdue ? 'badge-overdue' : 'badge-date'}`}>
              {overdue ? 'Overdue: ' : 'Due: '}
              {formatDate(task.dueDate)}
            </span>
          )}
        </span>
      </button>

      <div className="task-buttons">
        <button
          type="button"
          className="btn btn-secondary btn-small"
          onClick={() => onEdit(task.id)}
          aria-label={`Edit "${task.name}"`}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger btn-small"
          onClick={() => onDelete(task)}
          aria-label={`Delete "${task.name}"`}
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TaskItem;

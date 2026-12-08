import React from 'react';
import TaskItem from './TaskItem';

// Message displayed when there is no task for the selected filter
const emptyMessages = {
  all: 'No tasks yet. Add one with the form!',
  active: 'No active tasks. Well done!',
  completed: 'No completed tasks yet.',
};

// TaskList: displays the list of tasks, or a message if the list is empty.
const TaskList = ({
  tasks,
  status,
  editingId,
  onToggle,
  onEdit,
  onCancelEdit,
  onUpdate,
  onDelete,
}) => {
  if (tasks.length === 0) {
    return <p className="empty">{emptyMessages[status]}</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          isEditing={task.id === editingId}
          onToggle={onToggle}
          onEdit={onEdit}
          onCancelEdit={onCancelEdit}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default TaskList;

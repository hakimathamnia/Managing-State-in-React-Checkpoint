// Small functions used to filter, sort and display the tasks

// "order" is used to sort: high priority first
export const PRIORITIES = [
  { value: 'high', label: 'High', order: 1 },
  { value: 'medium', label: 'Medium', order: 2 },
  { value: 'low', label: 'Low', order: 3 },
];

// Get the priority object of a task
export const getPriority = (task) =>
  PRIORITIES.find((priority) => priority.value === task.priority);

// Keep only the tasks of the selected status
export const filterTasks = (tasks, status) => {
  if (status === 'active') return tasks.filter((task) => !task.completed);
  if (status === 'completed') return tasks.filter((task) => task.completed);
  return tasks;
};

// Sort the tasks. sort() changes the array, so we sort a copy to never modify the state.
export const sortTasks = (tasks, sortBy) => {
  const copy = [...tasks];

  if (sortBy === 'priority') {
    return copy.sort((a, b) => getPriority(a).order - getPriority(b).order);
  }

  if (sortBy === 'dueDate') {
    return copy.sort((a, b) => {
      // Tasks without a due date go to the end
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      // Dates are saved as "YYYY-MM-DD", so they can be compared as text
      return a.dueDate.localeCompare(b.dueDate);
    });
  }

  // Newest first: the id is the creation time
  return copy.sort((a, b) => b.id - a.id);
};

// Convert a "YYYY-MM-DD" text to a local date (midnight)
const toDate = (dateText) => new Date(`${dateText}T00:00:00`);

// Display a date like "Dec 22, 2026"
export const formatDate = (dateText) =>
  toDate(dateText).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

// A task is overdue if it is still active and its due date is before today
export const isOverdue = (task) => {
  if (!task.dueDate || task.completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return toDate(task.dueDate) < today;
};

// Functions to read and write the tasks in localStorage

const STORAGE_KEY = 'todo-tasks';

// Read the saved tasks. Returns an empty list if there is nothing saved
// or if the saved data can't be read.
export const loadTasks = () => {
  try {
    const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(tasks) ? tasks : [];
  } catch (error) {
    return [];
  }
};

// Save the tasks. localStorage only stores text, so the list is converted to JSON.
export const saveTasks = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('The tasks could not be saved:', error);
  }
};

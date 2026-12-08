import React, { useEffect, useState } from 'react';
import ConfirmDialog from './components/ConfirmDialog';
import TaskFilter from './components/TaskFilter';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { loadTasks, saveTasks } from './utils/storage';
import { filterTasks, sortTasks } from './utils/tasks';
import './App.css';

// App: main component. It keeps the list of tasks in its state
// and gives the data and the functions to the other components with props.
function App() {
  // loadTasks is passed as a function, so localStorage is read only once
  const [tasks, setTasks] = useState(loadTasks);
  const [editingId, setEditingId] = useState(null); // id of the task being edited
  const [taskToDelete, setTaskToDelete] = useState(null); // task waiting for confirmation
  const [status, setStatus] = useState('all'); // all | active | completed
  const [sortBy, setSortBy] = useState('newest'); // newest | priority | dueDate

  // Save the tasks in localStorage each time the list changes
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // Add a new task at the end of the list
  const addTask = (values) => {
    setTasks([...tasks, { ...values, id: Date.now(), completed: false }]);
    // A new task is active, so it would be hidden by the "Completed" filter
    if (status === 'completed') setStatus('all');
  };

  // Replace the values of one task, then close the edit form
  const updateTask = (id, values) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, ...values } : task)));
    setEditingId(null);
  };

  // Switch a task between active and completed
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete the task only after the user has confirmed
  const confirmDelete = () => {
    setTasks(tasks.filter((task) => task.id !== taskToDelete.id));
    setTaskToDelete(null);
  };

  // These values are calculated from the state, so they don't need their own state
  const completedCount = tasks.filter((task) => task.completed).length;
  const counts = {
    all: tasks.length,
    active: tasks.length - completedCount,
    completed: completedCount,
  };
  const visibleTasks = sortTasks(filterTasks(tasks, status), sortBy);

  return (
    <div className="App">
      <header className="header">
        <h1>
          ✅ My <span>To-Do</span> List
        </h1>
        <p>
          {tasks.length === 0
            ? 'Add your first task to get started'
            : `${completedCount} of ${tasks.length} tasks completed`}
        </p>
        {tasks.length > 0 && (
          <progress
            className="progress"
            value={completedCount}
            max={tasks.length}
            aria-label="Completed tasks"
          />
        )}
      </header>

      <main className="container">
        <section className="card">
          <h2>Add a new task</h2>
          <TaskForm submitLabel="Add task" onSubmit={addTask} />
        </section>

        <section>
          <TaskFilter
            status={status}
            sortBy={sortBy}
            counts={counts}
            onStatusChange={setStatus}
            onSortChange={setSortBy}
          />
          <TaskList
            tasks={visibleTasks}
            status={status}
            editingId={editingId}
            onToggle={toggleTask}
            onEdit={setEditingId}
            onCancelEdit={() => setEditingId(null)}
            onUpdate={updateTask}
            onDelete={setTaskToDelete}
          />
        </section>
      </main>

      <footer className="footer">Hakim Athamnia — GOMYCODE</footer>

      {taskToDelete && (
        <ConfirmDialog
          title="Delete this task?"
          message={`"${taskToDelete.name}" will be permanently deleted.`}
          onConfirm={confirmDelete}
          onCancel={() => setTaskToDelete(null)}
        />
      )}
    </div>
  );
}

export default App;

# Managing State in React Checkpoint — To-Do List

GOMYCODE checkpoint — Front End Development : Managing State in React.
A To-Do List application to add, edit, delete and complete tasks. The tasks are saved in the browser.

**Author:** Hakim Athamnia — [github.com/hakimathamnia](https://github.com/hakimathamnia)

![Screenshot of the To-Do List](screenshot.png)

## Run the project

You need [Node.js](https://nodejs.org) installed.

```bash
git clone https://github.com/hakimathamnia/Managing-State-in-React-Checkpoint.git
cd Managing-State-in-React-Checkpoint
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

## What was asked

1. **Add a task:** form with a name and a description. Both fields are required, and an error message is displayed under each empty field
2. **Display the tasks:** each task can be edited, deleted or marked as completed. Completed tasks are green and crossed out
3. **Edit a task:** click on the task (or on "Edit") to open a form pre-filled with its details
4. **Delete a task:** a confirmation window is displayed before deleting
5. **Browser storage:** the tasks are loaded from `localStorage` when the app starts and saved at each change
6. **Style:** CSS only, responsive (desktop, tablet and mobile)

**Optional features:** filter by status (all, active, completed), sort by priority or due date, due dates with an "Overdue" badge.

## Components

| Component | Role |
|---|---|
| `App` | Keeps the list of tasks in its state and contains the functions to change it |
| `TaskForm` | Form with validation, used to add and to edit a task |
| `TaskList` | Displays the list, or a message if it is empty |
| `TaskItem` | Displays one task, or its edit form |
| `TaskFilter` | Filter buttons and sort select |
| `ConfirmDialog` | Confirmation window before deleting |

## How the state is managed

- The list of tasks is in `App` only. The other components receive the data and the functions with **props** (lifting state up)
- The state is never modified directly: a new array is created with `map`, `filter` or the spread operator
- `useState(loadTasks)` reads `localStorage` only once, when the app starts
- `useEffect` with `[tasks]` saves the list each time it changes
- `TaskForm` is a controlled form: it has its own state for the values and the errors
- The filtered list and the counters are calculated from the tasks, so they don't need their own state

## Project structure

```
src/
├── components/
│   ├── ConfirmDialog.js
│   ├── TaskFilter.js
│   ├── TaskForm.js
│   ├── TaskItem.js
│   └── TaskList.js
├── utils/
│   ├── storage.js   # read and write in localStorage
│   └── tasks.js     # filter, sort and date functions
├── App.js
├── App.css
└── index.js
```

## Good to know

The tasks are saved in the browser, so they are not shared between two browsers or two computers.

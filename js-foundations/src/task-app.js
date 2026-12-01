import {
  addTask,
  completeTask,
  removeTask,
  filterTasks,
  summarizeTasks
} from './tasks.js';

const form = document.querySelector('#task-form');
const taskList = document.querySelector('#task-list');
const message = document.querySelector('#task-message');
const filter = document.querySelector('#task-filter');
const summary = document.querySelector('#task-summary');
const input = document.querySelector('#task-title');

if (!form || !taskList || !message || !filter || !summary || !input) {
  throw new Error('Task interface is missing a required element.');
}

let tasks = [];

// Render the task list
function renderTasks() {
  taskList.replaceChildren();

  const visibleTasks = filter.value === 'incomplete'
    ? filterTasks(tasks)
    : tasks;

  const totals = summarizeTasks(tasks);

  summary.textContent =
    `Completed: ${totals.completed} | Incomplete: ${totals.incomplete}`;

  if (visibleTasks.length === 0) {
    const item = document.createElement('li');
    item.textContent = tasks.length === 0
      ? 'No tasks yet. Add a task to get started.'
      : 'No incomplete tasks.';
    taskList.appendChild(item);
    return;
  }

  for (const task of visibleTasks) {
    const item = document.createElement('li');

    const title = document.createElement('span');
    title.textContent = task.title;

    if (task.complete) {
      title.style.textDecoration = 'line-through';
    }

    const completeButton = document.createElement('button');
    completeButton.type = 'button';
    completeButton.textContent = task.complete ? 'Completed' : 'Complete';
    completeButton.disabled = task.complete;
    completeButton.dataset.action = 'complete';
    completeButton.dataset.id = task.id;
    completeButton.setAttribute('aria-label',
      `${task.complete ? 'Completed' : 'Complete'} ${task.title}`);

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.textContent = 'Remove';
    removeButton.dataset.action = 'remove';
    removeButton.dataset.id = task.id;
    removeButton.setAttribute('aria-label', `Remove ${task.title}`);

    item.append(title, ' ', completeButton, ' ', removeButton);
    taskList.appendChild(item);
  }
}

// Add a task
form.addEventListener('submit', event => {
  event.preventDefault();

  const title = String(new FormData(form).get('title') ?? '').trim();

  if (!title) {
    message.textContent = 'Please enter a task name.';
    input.setAttribute('aria-invalid', 'true');
    input.focus();
    return;
  }

  input.removeAttribute('aria-invalid');

  tasks = addTask(tasks, {
    id: crypto.randomUUID(),
    title,
    complete: false
  });

  renderTasks();
  form.reset();
  message.textContent = 'Task added successfully.';
  input.focus();
});

// Complete or remove a task
taskList.addEventListener('click', event => {
  const button = event.target.closest('button');

  if (!button) return;

  const id = button.dataset.id;

  if (button.dataset.action === 'complete') {
    tasks = completeTask(tasks, id);
    message.textContent = 'Task completed.';
  }

  if (button.dataset.action === 'remove') {
    tasks = removeTask(tasks, id);
    message.textContent = 'Task removed.';
  }

  renderTasks();

  const nextButton = taskList.querySelector('button:not(:disabled)');
  (nextButton || input).focus();
});

// Filter tasks
filter.addEventListener('change', renderTasks);

// Initial display
renderTasks();
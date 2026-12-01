import {
  addTask,
  completeTask,
  removeTask,
  filterTasks,
  summarizeTasks
} from './tasks.js';

import { loadTasks, saveTasks } from './storage.js';

const form = document.querySelector('#task-form');
const taskList = document.querySelector('#task-list');
const message = document.querySelector('#task-message');
const filter = document.querySelector('#task-filter');
const summary = document.querySelector('#task-summary');
const input = document.querySelector('#task-title');
const clearCompleted = document.querySelector('#clear-completed');

if (!form || !taskList || !message || !filter || !summary || !input) {
  throw new Error('Task interface is missing a required element.');
}

const saved = loadTasks();
let tasks = saved.tasks;

const storageBlocked =
  saved.status === 'invalid' || saved.status === 'error';

// Save changes and report the result
function persistTasks(successMessage) {
  if (storageBlocked) {
    message.textContent =
      `${successMessage} Changes are temporary because saved data could not be read.`;
    return;
  }

  if (saveTasks(tasks)) {
    message.textContent = successMessage;
  } else {
    message.textContent =
      `${successMessage} Changes could not be saved.`;
  }
}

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

  persistTasks('Task added successfully.');
  renderTasks();
  form.reset();
  input.focus();
});

// Complete or remove a task
taskList.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');

  if (!button || !taskList.contains(button)) return;

  const id = button.dataset.id;

  if (button.dataset.action === 'complete') {
    tasks = completeTask(tasks, id);
    persistTasks('Task completed.');
  }

  if (button.dataset.action === 'remove') {
    tasks = removeTask(tasks, id);
    persistTasks('Task removed.');
  }

  renderTasks();

  const nextButton = taskList.querySelector('button:not(:disabled)');
  (nextButton || input).focus();
});

// Filter tasks
filter.addEventListener('change', renderTasks);
clearCompleted.addEventListener('click', () => {
  tasks = filterTasks(tasks);
  persistTasks('Completed tasks cleared.');
  renderTasks();
});

// Initial display
renderTasks();

if (saved.status === 'loaded') {
  message.textContent = 'Saved tasks loaded.';
} else if (saved.status === 'missing') {
  message.textContent = 'No saved tasks yet.';
} else {
  message.textContent =
    'Saved tasks could not be read. Original storage has been preserved. Changes are temporary.';
}
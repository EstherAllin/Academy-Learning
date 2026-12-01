const STORAGE_KEY = 'elsa-tasks';

// Validate stored tasks
function isValidTask(task) {
  return (
    task !== null &&
    typeof task === 'object' &&
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    typeof task.complete === 'boolean'
  );
}

// Load saved tasks
export function loadTasks() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored === null) {
      return { tasks: [], status: 'missing' };
    }

    const parsed = JSON.parse(stored);

    if (!Array.isArray(parsed) || !parsed.every(isValidTask)) {
      return { tasks: [], status: 'invalid' };
    }

    return { tasks: parsed, status: 'loaded' };
    } catch {
    return { tasks: [], status: 'error' };
  }
}
// Save tasks
export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}
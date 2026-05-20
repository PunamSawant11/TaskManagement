const STORAGE_KEY = 'task-dashboard-tasks'

export async function loadTasks() {
  const savedTasks = localStorage.getItem(STORAGE_KEY)

  if (savedTasks) {
    return JSON.parse(savedTasks)
  }

  const response = await fetch('/tasks.json')

  if (!response.ok) {
    throw new Error('Unable to load tasks. Please refresh and try again.')
  }

  const tasks = await response.json()
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))

  return tasks
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

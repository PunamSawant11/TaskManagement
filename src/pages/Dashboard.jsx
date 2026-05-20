import { useEffect, useMemo, useState } from 'react'
import FilterBar from '../components/FilterBar'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import { TASK_STATUS } from '../constants/taskStatus'
import { loadTasks, saveTasks } from '../services/taskService'

function buildTaskStats(tasks) {
  return [
    { label: 'Total Tasks', value: tasks.length },
    {
      label: 'In Progress',
      value: tasks.filter((task) => task.status === TASK_STATUS.IN_PROGRESS).length,
    },
    {
      label: 'Completed',
      value: tasks.filter((task) => task.status === TASK_STATUS.COMPLETED).length,
    },
  ]
}

function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [activeFilter, setActiveFilter] = useState(TASK_STATUS.ALL)
  const [taskToEdit, setTaskToEdit] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [hasLoaded, setHasLoaded] = useState(false)

  useEffect(() => {
    let isMounted = true

    async function initializeTasks() {
      try {
        const initialTasks = await loadTasks()

        if (!isMounted) {
          return
        }

        setTasks(initialTasks)
        setError('')
        setHasLoaded(true)
      } catch (loadError) {
        if (isMounted) {
          setError(loadError.message)
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    initializeTasks()

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    if (hasLoaded) {
      saveTasks(tasks)
    }
  }, [hasLoaded, tasks])

  const filteredTasks = useMemo(() => {
    if (activeFilter === TASK_STATUS.ALL) {
      return tasks
    }

    return tasks.filter((task) => task.status === activeFilter)
  }, [activeFilter, tasks])

  const taskStats = useMemo(() => buildTaskStats(tasks), [tasks])

  function handleSaveTask(taskData) {
    if (taskData.id) {
      setTasks((currentTasks) =>
        currentTasks.map((task) => (task.id === taskData.id ? taskData : task)),
      )
      setTaskToEdit(null)
      return
    }

    const newTask = {
      ...taskData,
      id: crypto.randomUUID(),
    }

    setTasks((currentTasks) => [newTask, ...currentTasks])
  }

  function handleDeleteTask(taskId) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))

    if (taskToEdit?.id === taskId) {
      setTaskToEdit(null)
    }
  }

  function handleEditTask(task) {
    setTaskToEdit(task)
  }

  if (isLoading) {
    return <main className="app-shell centered-message">Loading task dashboard...</main>
  }

  if (error) {
    return <main className="app-shell centered-message error-message">{error}</main>
  }

  return (
    <main className="app-shell">
      <section className="hero panel">
        <div>
          <p className="eyebrow">React Assignment</p>
          <h1>Task Management Dashboard</h1>
          <p className="hero-copy">
            Manage deadlines, update task progress, and keep work visible with a clean
            React dashboard built using functional components and hooks.
          </p>
        </div>

        <div className="stats-grid">
          {taskStats.map((stat) => (
            <article key={stat.label} className="stat-card">
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </article>
          ))}
        </div>
      </section>

      <div className="dashboard-grid">
        <div className="left-column">
          <TaskForm
            key={taskToEdit?.id ?? 'new-task'}
            taskToEdit={taskToEdit}
            onSave={handleSaveTask}
            onCancel={() => setTaskToEdit(null)}
          />
          <FilterBar
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            taskCount={filteredTasks.length}
          />
        </div>

        <TaskList tasks={filteredTasks} onEdit={handleEditTask} onDelete={handleDeleteTask} />
      </div>
    </main>
  )
}

export default Dashboard

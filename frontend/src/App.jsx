import { useEffect, useMemo, useState } from 'react'
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from './services/taskService'
import './App.css'

function formatDate(value) {
  if (!value) return '—'

  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('ALL')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'Medium',
  })

  useEffect(() => {
    async function loadTasks() {
      try {
        setError('')
        const data = await getTasks()
        setTasks(data.map(task => ({ ...task, priority: 'Medium' })))
      } catch (err) {
        setError(err.message || 'Unable to load tasks.')
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  const completed = tasks.filter(task => task.status === 'COMPLETED').length
  const pending = tasks.length - completed

  const filteredTasks = useMemo(() => tasks.filter(task => {
    const matchesFilter = filter === 'ALL' || task.status === filter
    const matchesSearch =
      `${task.title} ${task.description || ''}`
        .toLowerCase()
        .includes(search.toLowerCase())

    return matchesFilter && matchesSearch
  }), [tasks, filter, search])

  function openForm(task = null) {
    setError('')
    setEditingTask(task)
    setForm(task
      ? {
          title: task.title,
          description: task.description || '',
          priority: task.priority || 'Medium',
        }
      : { title: '', description: '', priority: 'Medium' })
    setShowForm(true)
  }

  async function saveTask(event) {
    event.preventDefault()

    if (!form.title.trim()) return

    setSaving(true)
    setError('')

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      status: editingTask ? editingTask.status : 'PENDING',
    }

    try {
      if (editingTask) {
        const updated = await updateTask(editingTask.id, payload)

        setTasks(current => current.map(task =>
          task.id === editingTask.id
            ? { ...updated, priority: form.priority }
            : task
        ))
      } else {
        const created = await createTask(payload)

        setTasks(current => [
          { ...created, priority: form.priority },
          ...current,
        ])
      }

      setShowForm(false)
      setEditingTask(null)
    } catch (err) {
      setError(err.message || 'Unable to save task.')
    } finally {
      setSaving(false)
    }
  }

  async function toggleTask(task) {
    setError('')

    const newStatus =
      task.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED'

    try {
      const updated = await updateTask(task.id, {
        title: task.title,
        description: task.description || '',
        status: newStatus,
      })

      setTasks(current => current.map(item =>
        item.id === task.id
          ? { ...updated, priority: item.priority }
          : item
      ))
    } catch (err) {
      setError(err.message || 'Unable to update task status.')
    }
  }

  async function removeTask(id) {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return
    }

    setError('')

    try {
      await deleteTask(id)
      setTasks(current => current.filter(task => task.id !== id))
    } catch (err) {
      setError(err.message || 'Unable to delete task.')
    }
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">D</div>
          <span>DevTrack<span className="brand-dot">.</span></span>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav>
          <button className="nav-item active" onClick={() => setFilter('ALL')}>
            ▦ <span>Dashboard</span>
          </button>
          <button className="nav-item" onClick={() => setFilter('ALL')}>
            ☷ <span>All Tasks</span>
          </button>
          <button className="nav-item" onClick={() => setFilter('PENDING')}>
            ◷ <span>Pending</span>
          </button>
          <button className="nav-item" onClick={() => setFilter('COMPLETED')}>
            ✓ <span>Completed</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">SB</div>
          <div className="profile-info">
            <strong>Developer</strong>
            <span>Personal workspace</span>
          </div>
          <span className="profile-menu">···</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> Dashboard</div>
          <div className="topbar-right">
            <span className="today-label">DECEMBER 2026</span>
            <div className="top-avatar">SB</div>
          </div>
        </header>

        <section className="dashboard">
          <div className="welcome-row">
            <div>
              <div className="eyebrow">OVERVIEW</div>
              <h1>Good to see you, Developer <span>✦</span></h1>
              <p>Here's what's happening with your projects today.</p>
            </div>
            <button className="primary-button" onClick={() => openForm()}>
              <span>＋</span> Add New Task
            </button>
          </div>

          {error && (
            <div className="empty-state" role="alert">
              <p>{error}</p>
              <button className="secondary-button" onClick={() => window.location.reload()}>
                Reload dashboard
              </button>
            </div>
          )}

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span>Total Tasks</span>
                <span className="stat-icon purple">▤</span>
              </div>
              <div className="stat-number">{tasks.length}</div>
              <div className="stat-caption">Tasks in your workspace</div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Completed</span>
                <span className="stat-icon green">✓</span>
              </div>
              <div className="stat-number">{completed}</div>
              <div className="stat-caption">Successfully finished</div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Pending</span>
                <span className="stat-icon orange">◷</span>
              </div>
              <div className="stat-number">{pending}</div>
              <div className="stat-caption">Still in progress</div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Completion Rate</span>
                <span className="stat-icon blue">↗</span>
              </div>
              <div className="stat-number">
                {tasks.length ? Math.round(completed / tasks.length * 100) : 0}%
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${tasks.length ? completed / tasks.length * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </div>

          <section className="tasks-section">
            <div className="tasks-heading">
              <div>
                <h2>Your Tasks</h2>
                <p>Manage and keep track of your work.</p>
              </div>
              <div className="search-box">
                <span>⌕</span>
                <input
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                  placeholder="Search tasks..."
                />
              </div>
            </div>

            <div className="filter-row">
              {['ALL', 'PENDING', 'COMPLETED'].map(item => (
                <button
                  key={item}
                  className={`filter-button ${filter === item ? 'selected' : ''}`}
                  onClick={() => setFilter(item)}
                >
                  {item === 'ALL'
                    ? 'All Tasks'
                    : item === 'PENDING' ? 'Pending' : 'Completed'}
                  {item === 'ALL' && <span>{tasks.length}</span>}
                </button>
              ))}
            </div>

            <div className="task-list">
              {loading ? (
                <div className="empty-state">
                  <h3>Loading tasks...</h3>
                  <p>Connecting to the DevTrack API.</p>
                </div>
              ) : (
                filteredTasks.map(task => (
                  <article className="task-row" key={task.id}>
                    <button
                      className={`task-check ${task.status === 'COMPLETED' ? 'checked' : ''}`}
                      onClick={() => toggleTask(task)}
                      aria-label="Toggle task status"
                    >
                      {task.status === 'COMPLETED' ? '✓' : ''}
                    </button>

                    <div className="task-details">
                      <h3 className={task.status === 'COMPLETED' ? 'task-done' : ''}>
                        {task.title}
                      </h3>
                      <p>{task.description}</p>
                    </div>

                    <span className={`priority ${(task.priority || 'Medium').toLowerCase()}`}>
                      {task.priority || 'Medium'}
                    </span>

                    <span className={`status ${task.status.toLowerCase()}`}>
                      {task.status === 'COMPLETED' ? 'Completed' : 'Pending'}
                    </span>

                    <span className="task-date">{formatDate(task.createdAt)}</span>

                    <div className="task-actions">
                      <button onClick={() => openForm(task)} aria-label="Edit task">
                        ✎
                      </button>
                      <button onClick={() => removeTask(task.id)} aria-label="Delete task">
                        ×
                      </button>
                    </div>
                  </article>
                ))
              )}

              {!loading && filteredTasks.length === 0 && (
                <div className="empty-state">
                  <div>☷</div>
                  <h3>No tasks found</h3>
                  <p>Try another filter or create a new task.</p>
                </div>
              )}
            </div>

            <div className="list-footer">
              Showing {filteredTasks.length} of {tasks.length} tasks
            </div>
          </section>

          <footer className="page-footer">
            DevTrack <span>·</span> Stay organised. Keep building.
          </footer>
        </section>
      </main>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <form
            className="task-modal"
            onSubmit={saveTask}
            onClick={event => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <h2>{editingTask ? 'Edit Task' : 'Create New Task'}</h2>
                <p>Add the details of your task below.</p>
              </div>
              <button
                type="button"
                className="close-button"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>
            </div>

            <label>
              Task title
              <input
                required
                maxLength="150"
                value={form.title}
                onChange={event => setForm({ ...form, title: event.target.value })}
                placeholder="Enter task title"
              />
            </label>

            <label>
              Description
              <textarea
                maxLength="1000"
                value={form.description}
                onChange={event => setForm({ ...form, description: event.target.value })}
                placeholder="Describe your task..."
              />
            </label>

            <label>
              Priority
              <select
                value={form.priority}
                onChange={event => setForm({ ...form, priority: event.target.value })}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>

            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowForm(false)}
                disabled={saving}
              >
                Cancel
              </button>
              <button type="submit" className="primary-button" disabled={saving}>
                {saving
                  ? 'Saving...'
                  : editingTask ? 'Save Changes' : 'Create Task'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default App

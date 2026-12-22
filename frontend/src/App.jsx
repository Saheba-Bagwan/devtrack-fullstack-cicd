import { useMemo, useState } from 'react'
import './App.css'

const initialTasks = [
  { id: 1, title: 'Set up CI/CD pipeline', description: 'Configure automated GitHub Actions workflows.', status: 'COMPLETED', priority: 'High', date: 'Dec 20, 2026' },
  { id: 2, title: 'Build authentication module', description: 'Implement secure user authentication.', status: 'PENDING', priority: 'High', date: 'Dec 23, 2026' },
  { id: 3, title: 'Design dashboard interface', description: 'Create a responsive dashboard experience.', status: 'COMPLETED', priority: 'Medium', date: 'Dec 19, 2026' },
  { id: 4, title: 'Write API integration tests', description: 'Test REST API endpoints and validation.', status: 'PENDING', priority: 'Medium', date: 'Dec 25, 2026' },
  { id: 5, title: 'Configure Docker Compose', description: 'Set up frontend, backend and database services.', status: 'PENDING', priority: 'High', date: 'Dec 27, 2026' },
]

function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [filter, setFilter] = useState('ALL')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [form, setForm] = useState({ title: '', description: '', priority: 'Medium' })

  const completed = tasks.filter(task => task.status === 'COMPLETED').length
  const pending = tasks.length - completed

  const filteredTasks = useMemo(() => tasks.filter(task => {
    const matchesFilter = filter === 'ALL' || task.status === filter
    const matchesSearch = `${task.title} ${task.description}`.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  }), [tasks, filter, search])

  function openForm(task = null) {
    setEditingTask(task)
    setForm(task
      ? { title: task.title, description: task.description, priority: task.priority }
      : { title: '', description: '', priority: 'Medium' })
    setShowForm(true)
  }

  function saveTask(event) {
    event.preventDefault()
    if (!form.title.trim()) return

    if (editingTask) {
      setTasks(current => current.map(task =>
        task.id === editingTask.id ? { ...task, ...form } : task
      ))
    } else {
      setTasks(current => [{
        id: Date.now(),
        ...form,
        status: 'PENDING',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      }, ...current])
    }

    setShowForm(false)
    setEditingTask(null)
  }

  function toggleTask(id) {
    setTasks(current => current.map(task =>
      task.id === id
        ? { ...task, status: task.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED' }
        : task
    ))
  }

  function deleteTask(id) {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(current => current.filter(task => task.id !== id))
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
          <button className="nav-item active">▦ <span>Dashboard</span></button>
          <button className="nav-item" onClick={() => setFilter('ALL')}>☷ <span>All Tasks</span></button>
          <button className="nav-item" onClick={() => setFilter('PENDING')}>◷ <span>Pending</span></button>
          <button className="nav-item" onClick={() => setFilter('COMPLETED')}>✓ <span>Completed</span></button>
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

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-top"><span>Total Tasks</span><span className="stat-icon purple">▤</span></div>
              <div className="stat-number">{tasks.length}</div>
              <div className="stat-caption">Tasks in your workspace</div>
            </div>
            <div className="stat-card">
              <div className="stat-top"><span>Completed</span><span className="stat-icon green">✓</span></div>
              <div className="stat-number">{completed}</div>
              <div className="stat-caption">Successfully finished</div>
            </div>
            <div className="stat-card">
              <div className="stat-top"><span>Pending</span><span className="stat-icon orange">◷</span></div>
              <div className="stat-number">{pending}</div>
              <div className="stat-caption">Still in progress</div>
            </div>
            <div className="stat-card">
              <div className="stat-top"><span>Completion Rate</span><span className="stat-icon blue">↗</span></div>
              <div className="stat-number">{tasks.length ? Math.round(completed / tasks.length * 100) : 0}%</div>
              <div className="progress-track"><div className="progress-fill" style={{ width: `${tasks.length ? completed / tasks.length * 100 : 0}%` }} /></div>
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
                <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search tasks..." />
              </div>
            </div>

            <div className="filter-row">
              {['ALL', 'PENDING', 'COMPLETED'].map(item => (
                <button key={item} className={`filter-button ${filter === item ? 'selected' : ''}`} onClick={() => setFilter(item)}>
                  {item === 'ALL' ? 'All Tasks' : item === 'PENDING' ? 'Pending' : 'Completed'}
                  {item === 'ALL' && <span>{tasks.length}</span>}
                </button>
              ))}
            </div>

            <div className="task-list">
              {filteredTasks.map(task => (
                <article className="task-row" key={task.id}>
                  <button className={`task-check ${task.status === 'COMPLETED' ? 'checked' : ''}`} onClick={() => toggleTask(task.id)} aria-label="Toggle task status">
                    {task.status === 'COMPLETED' ? '✓' : ''}
                  </button>
                  <div className="task-details">
                    <h3 className={task.status === 'COMPLETED' ? 'task-done' : ''}>{task.title}</h3>
                    <p>{task.description}</p>
                  </div>
                  <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                  <span className={`status ${task.status.toLowerCase()}`}>{task.status === 'COMPLETED' ? 'Completed' : 'Pending'}</span>
                  <span className="task-date">{task.date}</span>
                  <div className="task-actions">
                    <button onClick={() => openForm(task)} aria-label="Edit task">✎</button>
                    <button onClick={() => deleteTask(task.id)} aria-label="Delete task">×</button>
                  </div>
                </article>
              ))}

              {filteredTasks.length === 0 && (
                <div className="empty-state">
                  <div>☷</div>
                  <h3>No tasks found</h3>
                  <p>Try another filter or create a new task.</p>
                </div>
              )}
            </div>
            <div className="list-footer">Showing {filteredTasks.length} of {tasks.length} tasks</div>
          </section>
          <footer className="page-footer">DevTrack <span>·</span> Stay organised. Keep building.</footer>
        </section>
      </main>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <form className="task-modal" onSubmit={saveTask} onClick={event => event.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <h2>{editingTask ? 'Edit Task' : 'Create New Task'}</h2>
                <p>Add the details of your task below.</p>
              </div>
              <button type="button" className="close-button" onClick={() => setShowForm(false)}>×</button>
            </div>
            <label>Task title<input required maxLength="150" value={form.title} onChange={event => setForm({ ...form, title: event.target.value })} placeholder="Enter task title" /></label>
            <label>Description<textarea maxLength="1000" value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} placeholder="Describe your task..." /></label>
            <label>Priority<select value={form.priority} onChange={event => setForm({ ...form, priority: event.target.value })}><option>Low</option><option>Medium</option><option>High</option></select></label>
            <div className="modal-actions">
              <button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className="primary-button">{editingTask ? 'Save Changes' : 'Create Task'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default App

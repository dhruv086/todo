// ...existing code...
import React, { useState, useEffect, useCallback, useMemo } from 'react'
import Todo from './components/Todo'
const STORAGE_KEY = 'todo_app_tasks_v1'

const App = () => {
  const [title, setTitle] = useState('')
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all') // all | pending | completed
  const [sortOrder, setSortOrder] = useState('newest') // newest | oldest

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setTasks(JSON.parse(raw))
    } catch {
      setTasks([])
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      /* ignore */
    }
  }, [tasks])

  const addTask = useCallback(
    (e) => {
      e.preventDefault()
      const value = title.trim()
      if (!value) return
      const newTask = {
        id: String(Date.now()) + Math.random().toString(36).slice(2, 7),
        name: value,
        status: 'pending',
        createdAt: Date.now(),
      }
      setTasks((prev) => [newTask, ...prev])
      setTitle('')
    },
    [title]
  )

  const toggleStatus = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' } : t
      )
    )
  }, [])

  const handleDelete = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const filteredAndSorted = useMemo(() => {
    const filtered =
      filter === 'all' ? tasks : tasks.filter((t) => t.status === filter)

    const sorted = filtered.slice().sort((a, b) => {
      if (sortOrder === 'newest') return b.createdAt - a.createdAt
      return a.createdAt - b.createdAt
    })

    return sorted
  }, [tasks, filter, sortOrder])

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center py-12 px-4">
      {/* <div className="w-full max-w-3xl bg-white shadow-md rounded-lg p-6">
        <h1 className="text-2xl font-semibold mb-4 text-gray-800">Todo — Tasks</h1>

        <form onSubmit={addTask} className="flex gap-2 mb-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add task title"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-300 outline-none"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Add
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Filter:</label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-2 py-1 border rounded"
            >
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Sort:</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="px-2 py-1 border rounded"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>

          <div className="ml-auto text-sm text-gray-600">
            Total: <span className="font-medium">{tasks.length}</span>
          </div>
        </div>

        {filteredAndSorted.length === 0 ? (
          <div className="text-center text-gray-500 py-8">No tasks</div>
        ) : (
          <div className="space-y-3">
            {filteredAndSorted.map((item) => (
              <div
                key={item.id}
                className="bg-gray-50 border border-gray-200 p-4 rounded-md shadow-sm flex items-center justify-between"
              >
                <div>
                  <h3
                    className={`text-lg font-medium ${
                      item.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-800'
                    }`}
                  >
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {new Date(item.createdAt).toLocaleString()} • {item.status}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => toggleStatus(item.id)}
                    className={`px-3 py-1 rounded-md text-sm transition ${
                      item.status === 'completed'
                        ? 'bg-yellow-400 text-black hover:bg-yellow-500'
                        : 'bg-green-500 text-white hover:bg-green-600'
                    }`}
                  >
                    {item.status === 'completed' ? 'Mark Pending' : 'Mark Completed'}
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div> */}
      <Todo />
    </div>
  )
}

export default App
// ...existing code...
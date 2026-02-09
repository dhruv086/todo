// ...existing code...
import React, { useState, useMemo } from 'react'

const Todo = () => {
    const [input, setInput] = useState('')
    const [todos, setTodos] = useState([])
    const [filter, setFilter] = useState('all') // all | pending | completed

    function addTodo() {
        const text = input.trim()
        if (!text) return
        setTodos(prev => [
            ...prev,
            { id: Date.now(), text, status: 'pending', createdAt: Date.now() }
        ])
        setInput('')
    }

    function removeTodo(id) {
        setTodos(prev => prev.filter(t => t.id !== id))
    }

    function toggleTodoStatus(id) {
        setTodos(prev =>
            prev.map(t => (t.id === id ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' } : t))
        )
    }

    function markAllCompleted() {
        setTodos(prev => prev.map(t => ({ ...t, status: 'completed' })))
    }

    function clearCompleted() {
        setTodos(prev => prev.filter(t => t.status !== 'completed'))
    }

    const filtered = useMemo(() => {
        if (filter === 'all') return todos
        return todos.filter(t => t.status === filter)
    }, [todos, filter])

    const counts = useMemo(() => {
        return {
            all: todos.length,
            pending: todos.filter(t => t.status === 'pending').length,
            completed: todos.filter(t => t.status === 'completed').length,
        }
    }, [todos])

    return (
        <div className="max-w-3xl mx-auto p-4">
            <div className='p-5 text-center space-x-4 bg-teal-700 rounded-md flex flex-col md:flex-row items-center'>
                <input
                    value={input}
                    className='border p-3 text-xl md:flex-1 rounded-md'
                    onChange={(e) => setInput(e.target.value)}
                    type="text"
                    placeholder="New todo"
                />
                <div className="flex gap-2 mt-3 md:mt-0">
                    <button onClick={addTodo} className='text-white px-4 py-2 text-lg border rounded bg-blue-900'>
                        Add ToDo
                    </button>
                    <button onClick={markAllCompleted} className='text-white px-4 py-2 text-lg border rounded bg-green-700'>
                        Mark All Done
                    </button>
                </div>
            </div>

            <div className="flex items-center justify-between mt-4 gap-2">
                <div className="flex gap-2">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-3 py-1 rounded ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                    >
                        All ({counts.all})
                    </button>
                    <button
                        onClick={() => setFilter('pending')}
                        className={`px-3 py-1 rounded ${filter === 'pending' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                    >
                        Pending ({counts.pending})
                    </button>
                    <button
                        onClick={() => setFilter('completed')}
                        className={`px-3 py-1 rounded ${filter === 'completed' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                    >
                        Completed ({counts.completed})
                    </button>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={clearCompleted}
                        className="px-3 py-1 rounded bg-red-600 text-white"
                    >
                        Clear Completed
                    </button>
                </div>
            </div>

            <div className='p-4 space-y-3 mt-4'>
                {filtered.length === 0 ? (
                    <div className='text-center text-xl text-gray-600'>No todos yet</div>
                ) : (
                    filtered.map(todo => (
                        <div key={todo.id} className='flex items-center justify-between bg-amber-700 text-white p-4 rounded'>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => toggleTodoStatus(todo.id)}
                                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${todo.status === 'completed' ? 'bg-green-600' : 'bg-gray-800'}`}
                                    title="Toggle status"
                                >
                                    {todo.status === 'completed' ? '✓' : '○'}
                                </button>
                                <span className={`text-2xl ${todo.status === 'completed' ? 'line-through text-gray-200' : ''}`}>{todo.text}</span>
                            </div>

                            <div className="flex gap-2">
                                <button onClick={() => removeTodo(todo.id)} className='border p-3 bg-red-800 rounded'>
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default Todo
// ...existing code...
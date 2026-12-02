import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)

  function startEditing() {
    setDraft(todo.title)
    setEditing(true)
  }

  async function save() {
    const title = draft.trim()
    if (!title || title === todo.title) {
      setEditing(false)
      return
    }
    await onEdit(todo, title)
    setEditing(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') save()
    if (e.key === 'Escape') {
      setDraft(todo.title)
      setEditing(false)
    }
  }

  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo)}
        className="size-5 accent-indigo-600"
      />
      {editing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={save}
          onKeyDown={handleKeyDown}
          aria-label={`Edit ${todo.title}`}
          className="flex-1 rounded border border-indigo-400 px-2 py-1 text-slate-800 focus:outline-none"
        />
      ) : (
        <span
          onDoubleClick={startEditing}
          title="Double-click to edit"
          className={`flex-1 ${todo.done ? 'text-slate-400 line-through' : 'text-slate-800'}`}
        >
          {todo.title}
        </span>
      )}
      <button
        onClick={() => onDelete(todo)}
        className="text-sm text-slate-400 hover:text-red-600"
        aria-label={`Delete ${todo.title}`}
      >
        Delete
      </button>
    </li>
  )
}

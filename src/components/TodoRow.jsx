import { useState } from 'react'
import StatusSelect from './StatusSelect'

function TodoRow({ todo, setTodos }) {
  const [editing, setEditing] = useState(null)
  const [value, setValue] = useState(todo.text)

  const save = () => {
    if (!value.trim()) return
    setTodos(prev =>
      prev.map(t => (t.id === todo.id ? { ...t, text: value } : t))
    )
    setEditing(null)
  }

  const isDeadlineOverdue = () => {
    if (!todo.deadline) return false
    const deadlineDate = new Date(todo.deadline.split('.').reverse().join('-'))
    const today = new Date()
    return deadlineDate < today
  }

  return (
    <tr>
      <td onClick={() => setEditing('text')}>
        {editing === 'text' ? (
          <input
            className="edit-input"
            value={value}
            onChange={e => setValue(e.target.value)}
            onBlur={save}
            onKeyPress={e => e.key === 'Enter' && save()}
            autoFocus
          />
        ) : (
          todo.text
        )}
      </td>

      <td>
        <StatusSelect todo={todo} setTodos={setTodos} />
      </td>

      <td className={isDeadlineOverdue() ? 'deadline-overdue' : ''}>
        {todo.deadline}
      </td>
    </tr>
  )
}

export default TodoRow
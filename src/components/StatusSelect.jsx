function StatusSelect({ todo, setTodos }) {
  const handleChange = (e) => {
    const newStatus = e.target.value
    setTodos(prev =>
      prev.map(t => (t.id === todo.id ? { ...t, status: newStatus } : t))
    )
  }

  const getStatusClass = () => {
    switch(todo.status) {
      case 'done': return 'done'
      case 'active': return 'active'
      case 'canceled': return 'canceled'
      default: return ''
    }
  }

  return (
    <select
      className={`status-select ${getStatusClass()}`}
      value={todo.status}
      onChange={handleChange}
    >
      <option value="active">Активная задача</option>
      <option value="done">Задача выполнена</option>
      <option value="canceled">Задача отменена</option>
    </select>
  )
}

export default StatusSelect
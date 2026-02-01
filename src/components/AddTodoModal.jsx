import { useState } from 'react'

function AddTodoModal({ setTodos, close }) {
  const [text, setText] = useState('')
  const [status, setStatus] = useState('active')
  const [deadline, setDeadline] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!text || !deadline) {
      alert('Заполните все поля')
      return
    }

    const dateObj = new Date(deadline)
    const formattedDate = dateObj.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })

    setTodos(prev => [
      ...prev,
      {
        id: Date.now(),
        text,
        status,
        deadline: formattedDate
      }
    ])
    close()
  }

  const getStatusStyle = () => {
    switch(status) {
      case 'done': return { backgroundColor: '#D0FFBA', borderColor: '#D0FFBA' }
      case 'active': return { backgroundColor: 'rgba(255, 186, 186, 0.8)', borderColor: 'rgba(255, 186, 186, 0.8)' }
      case 'canceled': return { backgroundColor: 'rgba(255, 254, 186, 0.8)', borderColor: 'rgba(255, 254, 186, 0.8)' }
      default: return {}
    }
  }

  return (
    <div className="modal" onClick={e => e.stopPropagation()}>
      <button className="modal-close-btn" onClick={close}>×</button>
      
      <h3>Добавить новую задачу</h3>
      
      <form className="modal-form" onSubmit={submit}>
        <div className="input-row">
          <label className="input-label">Описание</label>
          <div className="input-field">
            <input
              className="modal-input"
              type="text"
              placeholder="Введите описание"
              value={text}
              onChange={e => setText(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="input-row">
          <label className="input-label">Статус</label>
          <div className="input-field">
            <select 
              className="modal-select"
              value={status}
              onChange={e => setStatus(e.target.value)}
              style={getStatusStyle()}
            >
              <option value="active">Активная задача</option>
              <option value="done">Задача выполнена</option>
              <option value="canceled">Задача отменена</option>
            </select>
          </div>
        </div>

        <div className="input-row">
          <label className="input-label">Дедлайн</label>
          <div className="input-field">
            <input
              className="modal-date"
              type="date"
              value={deadline}
              onChange={e => setDeadline(e.target.value)}
              required
            />
          </div>
        </div>

        <button type="submit" className="modal-submit-btn">
          Добавить задачу
        </button>
      </form>

    </div>
  )
}

export default AddTodoModal
import { useState } from 'react'
import Header from './components/Header'
import TodoTable from './components/TodoTable'
import AddTodoModal from './components/AddTodoModal'

function App() {
  const [filter, setFilter] = useState('all')
  const [todos, setTodos] = useState([
    { id: 1, text: 'Выполнить ЛР7', status: 'active', deadline: '18.02.2025' },
    { id: 2, text: 'Сдать курсач по БД', status: 'done', deadline: '27.02.2026' },
    { id: 3, text: 'Найти работу', status: 'done', deadline: '27.02.2026' },
  ])
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return todo.status === 'active'
    if (filter === 'completed') return todo.status === 'done' || todo.status === 'canceled'
    return true
  })

  return (
    <>
      <Header setFilter={setFilter} />
      <div className="app-container">
        <TodoTable todos={filteredTodos} setTodos={setTodos} />

        <button className="add-button" onClick={() => setIsModalOpen(true)}>
          Добавить задачу
        </button>

        {isModalOpen && <div className="modal-overlay" />}
        {isModalOpen && (
          <AddTodoModal setTodos={setTodos} close={() => setIsModalOpen(false)} />
        )}
      </div>
    </>
  )
}

export default App
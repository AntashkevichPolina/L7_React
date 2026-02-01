import TodoRow from './TodoRow'

function TodoTable({ todos, setTodos }) {
  const rowHeight = 63;
  
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Описание</th>
            <th>Статус</th>
            <th>Дедлайн</th>
          </tr>
        </thead>
        <tbody>
          {todos.map(todo => (
            <TodoRow key={todo.id} todo={todo} setTodos={setTodos} />
          ))}
        </tbody>
      </table>
      
      
      <div className="delete-buttons-container" style={{ height: `${todos.length * rowHeight}px` }}>
        {todos.map((todo, index) => (
          <div 
            key={todo.id} 
            className="delete-button-row" 
            style={{ 
              height: `${rowHeight}px`,
              marginTop: index === 0 ? '2px' : '0' 
            }}
          >
            <button 
              className="delete-button"
              onClick={() => setTodos(prev => prev.filter(t => t.id !== todo.id))}
            >
              🗑
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TodoTable
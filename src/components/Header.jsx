function Header({ setFilter }) {
  return (
    <div className="header">
      <div className="header-container">
        <span onClick={() => setFilter('all')}>Все задачи</span>
        <span onClick={() => setFilter('active')}>Активные задачи</span>
        <span onClick={() => setFilter('completed')}>Выполненные задачи</span>
      </div>
    </div>
  )
}

export default Header
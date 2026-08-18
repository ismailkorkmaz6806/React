import React from 'react'

function Todolist({ todos, onRemovetodo, uptadetodo }) {
  return (
    <div style={{ width: '100%', marginTop: '50px' }}>
      {
        todos && todos.map((todo) => {
          <Todo key={todo.id} todo={todo} onRemovetodo={onRemovetodo} uptadetodo={uptadetodo} />
        })
      }

    </div>
  )
}

export default Todolist
import { useState } from 'react'
import './App.css'
import Todocreate from './companents/Todocreate'
import Todolist from './companents/Todolist'

function App() {
  const [todos, setTodo] = useState([])

  const cratetodos = (newtodo) => {
    // Buraya yeni todo ekleme mantığı gelecek
    setTodo([...todos, newtodo]);//!bu sürekli yeni todo eklememizi sağlar
  }

  const removetodo = (todoid) => {
    setTodo(...todos.filter((todo) => todo.id !== todoid));
  }

  const uptadetodo = (newtodo) => {
    const uptadestodos = todos.map((todo) => {
      if (todo.id !== newtodo.id) {
        return todo;
      }
      return newtodo;

    })
    setTodo([...uptadestodos]);
  }

  return (
    <div className='App'>
      <div className='main'>

        <Todocreate onCreate={cratetodos} />{/*//probs oluşturuduk */}
        <Todolist todos={todos} onRemovetodo={removetodo} uptadetodo={uptadetodo} />
      </div>
    </div>
  )
}

export default App

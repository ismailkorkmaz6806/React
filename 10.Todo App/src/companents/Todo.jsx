import React, { useState } from 'react'
import { IoIosRemoveCircle } from "react-icons/io";
import { FaEdit } from "react-icons/fa";
import { FaCheck } from "react-icons/fa";
import '../App.css'
function Todo({ todo, onRemovetodo, uptadetodo }) {
  const [id, content] = todo;

  const [edittable, seteditatble] = useState(false);
  const [newtodo, setnewtodo] = useState(content);

  const removetodo = () => {
    onRemovetodo(id);
  }

  const uptadetodo = () => {
    const request = {
      id: id,
      content: newtodo
    }
    uptadetodo(request);
    seteditatble(false);
  }
  return (
    <div>
      <div style={{
        display: 'flex', flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between', border: '1px solid ligthgrey', marginTop: '6px'
      }}>
      </div>
      <div> {edittable ? <input style={{ width: '380px' }}
        value={newtodo} onChange={(e) => setnewtodo(e.target.value)} className='todo-input' type="text" /> : content}</div>
      <div>
        <IoIosRemoveCircle className='todo-icons' onClick={removetodo} />
        {
          edittable ? <FaCheck className='todo-icons' onClick={uptadetodo} />
            : <FaEdit className='todo-icons' onClick={() => seteditatble(true)} />
        }
      </div>
    </div>
  )
}

export default Todo

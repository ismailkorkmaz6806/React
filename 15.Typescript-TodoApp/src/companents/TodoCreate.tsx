import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import type { TodoTypes } from '../types/Types';
import { createTodo } from '../redux/todoSlice';


function TodoCreate() {

    const distpach = useDispatch();

    const [newTodo, setNewTodo] = useState<string>('');

    const handleCreateTodo = () => {
        if (newTodo.trim().length == 0) {
            alert("todo giriniz")
            return;
        }

        const payload: TodoTypes = {
            id: Math.floor(Math.random() * 999999999),
            content: newTodo
        }
        distpach(createTodo(payload));
        setNewTodo('');
    }

    return (
        <div className='todo-create'>
            <input
                value={newTodo}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTodo(e.target.value)}
                placeholder='Todo giriniz' className='todo-input' type="text" />
            <button onClick={handleCreateTodo} className='todo-create-button'>Oluştur</button>
        </div>
    )
}

export default TodoCreate
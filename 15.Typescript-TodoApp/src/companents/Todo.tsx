import React, { useState } from 'react'
import { IoMdRemoveCircleOutline } from "react-icons/io";
import { FaRegEdit } from "react-icons/fa";
import { FaCheck } from "react-icons/fa";
import type { TodoTypes } from '../types/Types';
import { useDispatch } from 'react-redux';
import { removeTodoById, uptadeTodo } from '../redux/todoSlice';
import { DiVim } from 'react-icons/di';

interface TodoProps {
    todoProps: TodoTypes
}


function Todo({ todoProps }: TodoProps) {
    const { id, content } = todoProps;

    const distpach = useDispatch();

    const [editable, setEditable] = useState<boolean>(false);
    const [newTodo, setNewTodo] = useState<string>(content);

    const handleRemoveTodo = () => {
        distpach(removeTodoById(id));
    }

    const handleUptadeTodo = () => {
        const payload: TodoTypes = {
            id: id,
            content: content
        }
        distpach(uptadeTodo(payload));
        setEditable(false);
    }

    return (
        <div className='icon'> {editable ? <input
            style={{ width: '400px', border: 'none', borderBottom: '1px solid lightgrey', outline: 'none' }}
            type="text" value={newTodo}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTodo(e.target.value)} />
            : <div>{content}</div>}

            <div >
                <IoMdRemoveCircleOutline onClick={handleRemoveTodo} style={{ cursor: 'pointer', marginRight: "5px" }} />
                {editable ? <FaCheck style={{ cursor: 'pointer', marginRight: "5px" }} onClick={handleUptadeTodo} /> :
                    <FaRegEdit onClick={() => setEditable(true)} style={{ cursor: 'pointer', marginRight: "5px" }} />}

            </div>
        </div>

    )
}

export default Todo
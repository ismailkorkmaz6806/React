import React, { useState } from 'react'
import '../App.css'

function Todocreate(onCreate) {
    {/*//probsu yakaladık */ }

    const [newtodo, setNewtodo] = useState('');

    const clearinput = () => {
        setNewtodo('');
    }

    const cratetodo = () => {
        if (!newtodo) return;

        const request = {
            id: Math.floor(Math.random() * 999999999999999),
            concent: newtodo
        }
        onCreate(request);
        clearinput();
    }


    return (
        <div className='todo-create'>
            <input
                value={newtodo}
                onChange={(e) => { setNewtodo(e.target.value) }}
                className='todo-input' type="text" placeholder='Todo giriniz' />
            <button onClick={cratetodo} className='todo-create-button'>Todo oluştur</button>
        </div>
    )
}

export default Todocreate
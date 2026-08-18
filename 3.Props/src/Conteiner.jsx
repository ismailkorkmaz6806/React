import React from 'react'
import { Children } from 'react'

function Conteiner({ children }) {
    return (
        <div>conteiner
            {children}
        </div>
    )
}

export default Conteiner
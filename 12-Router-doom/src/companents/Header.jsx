import React from 'react'
import { Link } from "react-router";


function header() {
    return (
        <div className='header'>
            <Link className='link' to="/">Anasayfa</Link>
            <Link className='link' to="/about">Hakkında</Link>
            <Link className='link' to="/product">Ürünlerimiz</Link>
            <Link className='link' to="/contact">İletişim</Link>

        </div>
    )
}

export default header
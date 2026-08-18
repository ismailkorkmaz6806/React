import React, { useState } from 'react';
import "../css/header.css";
import { CiShoppingBasket, CiLight } from "react-icons/ci";
import { FaMoon } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import Badge from '@mui/material/Badge';
import { useSelector } from 'react-redux';

function Header() {
    // 1. Kural: State her zaman fonksiyonun içinde tanımlanır.
    const [theme, setTheme] = useState(false);

    const navigate = useNavigate();

    const { products } = useSelector((store) => store.basket);
    const changeTheme = () => {
        const root = document.getElementById("root");
        const nextTheme = !theme; // Yeni değeri değişkene atıyoruz ki anlık kullanalım.

        setTheme(nextTheme);

        if (nextTheme) {
            root.style.backgroundColor = "black";
            root.style.color = "#fff";
        } else {
            root.style.backgroundColor = "#fff";
            root.style.color = "black";
        }
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between'
        }}>
            <div className='flex-row' onClick={() => navigate("")}>
                <img className="logo" src="./src/images/logo.png" alt="logo" />
                <p className='logo-text'>İsmail A.Ş</p>
            </div>

            <div className='flex-row'>
                <input className='search-input' type="text" placeholder='Birşeyler ara' />
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Badge badgeContent={products.length} color="error">
                        <CiShoppingBasket style={{ marginRight: '8px' }} className='icon' />
                    </Badge>



                    {theme ? (
                        <CiLight onClick={changeTheme} className='icon' />
                    ) : (
                        <FaMoon onClick={changeTheme} className='icon' />
                    )}
                </div>
            </div>
        </div>
    );
}

export default Header;
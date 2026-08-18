import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Product from './product'
import Conteiner from './conteiner'

function App() {
  const ürünismi = "Buzdolabı";

  return (
    <div>
      <Product ürünismi="Ayakkabı" fiyat={3200} />//*bunları product jsxinde props ile
      //*yakalarız
      <hr />
      <Product ürünismi="Pantolon" fiyat={1000} />

      <Product ürünismi={ürünismi} fiyat={10000} />

      <Conteiner />
      <Product />//*Compenent içinde compenent props sayesinde yapılır
      <Conteiner />
    </div>

  )
}

export default App

import { useState } from 'react'
import './App.css'
import Conteinerpage from './conteiner/Conteinerpage'
import Header from './companents/Header'
import { Router } from 'react-router-dom'
import Routerconfg from './config/Routerconfg'
import Loading from './companents/Loading'


function App() {


  return (
    <div>
      <Conteinerpage>
        <Header />
        <Routerconfg />
        <Loading />
      </Conteinerpage>
    </div>
  )
}

export default App

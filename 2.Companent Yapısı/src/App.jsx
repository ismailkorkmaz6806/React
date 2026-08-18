import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './login'//?Export defaultta böyle olur
import { isimler } from './login'//!Export etme böyle olur

function App() {

  return (
    <div>
      <Login />

    </div>
  )
}

export default App

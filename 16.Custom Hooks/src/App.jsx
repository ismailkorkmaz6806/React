import { useState } from 'react'

import './App.css'
import useCounter from './Hooks/useCounter'

function App() {
  //hooksu çağırdık
  const { count, arttır, azalt } = useCounter();
  return (
    <div>
      <div>{count}</div>
      <button onClick={arttır}>Arttır</button>
      <button onClick={azalt}>Azalt</button>
    </div>
  )
}

export default App

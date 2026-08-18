import { useState } from 'react'
import './App.css'
import Header from './header'
import { naturefotographs } from './data'
import 'css/natura.css'

function App() {


  return (
    <>

      <Header />
      <div className='natura-main'>
        {
          naturefotographs?.map((fotos) => {
            <Fotos key={fotos.id} fotos={fotos} />
          })
        }
      </div>
    </>
  )
}

export default App

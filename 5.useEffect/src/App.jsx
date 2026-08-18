import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [firstname, setFirstname] = useState();
  const [lastname, setLastname] = useState();

  useEffect(() => {
    console.log("her zaman çalışır")//!clg bunun kısaltmasıdır
  })

  useEffect(() => {
    console.log("ilk render edildiğinde çalışır")
  }, [])

  useEffect(() => {
    console.log("ilk render edildiğinde ve firstname state değeri değiştiğinde çalışır")
  }, [firstname])//*parametre sayısına göre çalışan useeffect sayısı değişir

  useEffect(() => {
    console.log("ilk render edildiğinde ve lastname state değeri değiştiğinde çalışır")
  }, [lastname])
  return (
    <div>
      <div><button onClick={() => setFirstname("İsmail")}>Adı Değiştir</button></div>
      <div><button onClick={() => setLastname("Korkmaz")}>Soyadı Değiştir</button></div></div>
  )

}

export default App

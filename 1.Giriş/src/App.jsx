import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let a = 15;
  const firstname = "soldierboy";

  let vize = 60;
  let final = 80;

  let isimler = [
    "Adem",
    "Sıla",
    "Zehra",
    "Göktürk"
  ]
  let sonuc = false;
  return (
    //style tagı içindeki ikinci süslü parantez ile css özellikleri veriyoruz
    <div>
      <p>
        {isimler.map((isim, index) => (
          <div style={{
            backgroundColor: "blue"
          }} key={index}>{isim} </div>

        ))}
      </p>
      //Turnery oparatörünün kullanımı aşağıdaki gibidir
      //ilk kısım doğruysa .alışır 2. kısım yanlışsa
      {(vize + final) / 2 >= 50 ? <p>Dersi geçtiniz</p> : <p>Dersi geçemediniz</p>}
      <p>
        {sonuc ? <p>Ehliyeti alabilirsin</p> : <p>Ehliyeti alamazsın</p>}
      </p>
      <p>
        a paranın değeri:{a}
        müşterinin adı:{firstname}
      </p>
    </div>
    //burda süslü parantez içinde return dışında 
    //tanımladığımız değeri htmlde değer olarak gözükmesini sağlar
    //normalde bunsuz düz a yazarsak string olarak algılar ve 15 yazmaz


  )
}

export default App

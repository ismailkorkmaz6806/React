import { useState } from 'react'
import './App.css'

function App() {
  //firstname ve lastname default değer bunların içine ismail ve korkmazı atıyoruz 
  // değiştirceğimiz ifade ise setli ifadeler
  const [firstname, setfirstname] = useState('ismail');
  const [lastname, setlastname] = useState('korkmaz');

  //*Default değerleri dizi olarakta verebiliriz
  const [names, setNames] = useState(['iso', 'maviş', 'salih', 'fatih']);
  console.log(names)

  //*yukardaki tanımlanması gereken fonksiyon
  const handlechange = () => {
    setfirstname("Mahmut");
  }

  //?obje olarakda tanımlanabilir default değeri
  const [info, setInfo] = useState[{ username: "ismail", password: 123 }]


  //!true or false değerleride verilebilir
  const [show, setShow] = useState(false);


  //Önemli madde useState:Bir state'in değerini set methodunu kullanarak değiştirdiğinde 
  // companent yeniden render edilir.bu rende edilmi olayında 1000 satırlık bir kodda sıkıntı olur
  //çünkü uygulamayı yavaşlatır sürekli tekrardan çalıştırdığınız içins

  const [count, setCount] = useState(0);

  const arttır = () => {
    setCount(count + 1)
  }

  return (

    //<div>{firstname}</div>


    //!bunu böylede yapabilirsiniz ya da yukarda bir fonk tanımlayıp aşağıdaki şekildede yapabilirsin
    //<button onClick={()=>{setfirstname('Mahmut')}}>İsmi Değiştir</button>
    // <button onClick={handlechange}>İsmi Değiştir</button>


    //*showun gösterimide bu şekildedir
    //{show ? <div>{info.firstname}{info.password}</div> :<div>Bilgileri gösterme</div>}



    <div>
      <div>{count}</div>
      <div><button onClick={arttır}>arttır</button></div>
    </div>


  )
}

export default App

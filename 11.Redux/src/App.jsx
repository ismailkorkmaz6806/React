import './App.css'
// useSelector: Store'daki veriyi çekmek için, useDispatch: Eylemleri (actions) tetiklemek için kullanılır.
import { useSelector, useDispatch } from 'react-redux'
// Slice dosyasında tanımladığımız arttırma ve azaltma fonksiyonlarını içeri alıyoruz.
import { increment, decrement } from './redux/counterSlice';
import Userlist from './Userlist';

function App() {
  // useSelector yardımıyla store.counter içindeki 'value' değerine ulaşıyoruz.
  // Bu değer değiştikçe React bu bileşeni otomatik olarak tekrar render eder (günceller).
  const { value } = useSelector((store) => store.counter);

  // Konsolda verinin anlık takibini yapıyoruz.
  console.log("Güncel Değer:", value);

  // Dispatch, yazdığımız 'increment' veya 'decrement' emirlerini Redux'a ileten postacıdır.
  const dispatch = useDispatch();

  return (
    <div>
      {/* Store'dan gelen canlı veri burada görüntülenir */}
      <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{value}</div>
      <div><Userlist /></div>
      <div>
        {/* Butonlara basıldığında ilgili aksiyonu 'dispatch' ederek Store'a gönderiyoruz */}
        <button onClick={() => dispatch(increment())}>Arttır</button>
        <button onClick={() => dispatch(decrement())}>Azalt</button>
      </div>
    </div>
  )
}

export default App
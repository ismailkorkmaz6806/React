import { configureStore } from '@reduxjs/toolkit' // Redux Store'u kolayca oluşturmaya yarayan temel fonksiyon.
import counterReducer from '../redux/counterSlice' // Slice dosyasından dışa aktardığın reducer'ı içeri alıyoruz.
import userReducer from '../redux/userSlice'


// Uygulamanın merkezi veri deposunu (Store) yapılandırıyoruz.
export const store = configureStore({
    // Reducer: Uygulamadaki farklı veri dilimlerini (slice) birleştiren ana merkezdir.
    reducer: {
        // 'counter' anahtarı ile counterReducer içindeki verilere (value: 55 gibi) ulaşmamızı sağlar.
        // useSelector((state) => state.counter) dediğinde buradaki isme bakılır.
        counter: counterReducer,
        user: userReducer
    },
})
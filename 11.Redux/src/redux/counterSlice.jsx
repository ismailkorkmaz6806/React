import { createSlice } from '@reduxjs/toolkit' // Redux'ın modern ve kolay hali olan 'slice' yapısını 
// oluşturmak için içe aktarılır.

// Uygulama ilk açıldığında verinin başlangıç değerleri.
const initialState = {
    value: 55, // Sayacın başlangıç değeri 55 olarak belirlenmiş.
}

// Bir veri dilimi (Slice) oluşturuyoruz.
export const counterSlice = createSlice({
    name: 'counter', // Bu dilimin adı (Store'da bu isimle eşleşebilir).
    initialState,    // Yukarıda tanımladığımız başlangıç değerlerini kullanır.

    // Reducers: Veriyi değiştirecek "eylem" (action) kurallarını tanımlar.
    reducers: {
        // 'increment' (arttır) eylemi çağrıldığında mevcut değeri 1 arttırır.
        increment: (state) => {
            state.value = state.value + 1;
        },
        // 'decrement' (azalt) eylemi çağrıldığında mevcut değeri 1 eksiltir.
        decrement: (state) => {
            state.value = state.value - 1;
        }
    },
})

// 'actions': Bileşenlerin (App.jsx gibi) bu fonksiyonları kullanabilmesi için dışa aktarırız.
export const { increment, decrement } = counterSlice.actions

// 'reducer': Bu dilimin tamamını Store'a (merkezi depo) kaydetmek için dışa aktarırız.
export default counterSlice.reducer
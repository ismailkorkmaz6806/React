import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

// Başlangıç durumunu tanımlıyoruz. 
// "innisialstate" yerine "initialState" (doğru yazım) kullanılmalı.
const initialState = {
    users: [],
    loading: false // 'loadin' yerine 'loading' daha standarttır.
}

// createAsyncThunk: Asenkron (API istekleri gibi) işlemleri yönetmek için kullanılır.
// İlk parametre action adıdır ('user/getAllusers'), ikinci parametre veriyi getiren fonksiyondur.
export const getAllusers = createAsyncThunk('user/getAllusers', async () => {
    const response = await axios.get("https://jsonplaceholder.typicode.com/users");
    // API'den gelen veriyi (response.data) döndürür. Bu veri 'action.payload' olur.
    return response.data;
})

export const userSlice = createSlice({
    name: 'user',
    initialState, // Yukarıda tanımladığımız başlangıç durumu
    reducers: {
        // Uygulama içindeki senkron (doğrudan) state güncellemeleri buraya yazılır.
    },
    // extraReducers: createAsyncThunk ile oluşturulan asenkron işlemleri yakalamak için kullanılır.
    extraReducers: (builder) => {
        // getAllusers.pending: İstek başladığında çalışır (opsiyonel, loading için kullanılır).
        builder.addCase(getAllusers.pending, (state) => {
            state.loading = true;
        });

        // getAllusers.fulfilled: İstek başarıyla tamamlandığında çalışır.
        builder.addCase(getAllusers.fulfilled, (state, action) => {
            state.loading = false;
            // API'den gelen veriyi (payload) users dizisine aktarıyoruz.
            state.users = action.payload;
        })

        // getAllusers.rejected: İstek hata aldığında çalışır (opsiyonel).
    }
})

// Slice içindeki reducer'ı ve varsa action'ları dışa aktarıyoruz.
// Not: counterSlice değil, userSlice.reducer olmalı.
export default userSlice.reducer;
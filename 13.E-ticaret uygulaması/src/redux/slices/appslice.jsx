import { createSlice } from '@reduxjs/toolkit'

// 's' harfini büyük yapıyoruz (CamelCase kuralı)
const initialState = {
    loading: false
}

export const productSlice = createSlice({
    name: 'product', // Burada 'app' yazmışsın, 'product' yapman daha mantıklı olur karışıklık olmasın
    initialState,    // Artık yukarıdaki 'initialState' ile eşleşiyor
    reducers: {
    },
    extraReducers: (builder) => {
        // API istekleri buraya gelecek
    }
})


export const { } = productSlice.actions

export default productSlice.reducer
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios';
import { act } from 'react';

const initialState = {
    products: [],
    selectedproducts: {},
    loading: false
}

const BASE_URL = "https://fakestoreapi.com";

export const getAllproducts = createAsyncThunk('getAllproducts', async () => {
    const response = await axios.get(`${BASE_URL}/products`)
    return response.data;
})


export const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {

        setselectedproducts: (state, action) => {
            state.selectedproducts = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getAllproducts.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(getAllproducts.fulfilled, (state, actions) => {
            state.loading = false;
            state.products = actions.payload;
        })
    }
})

export const { setselectedproducts } = productSlice.actions

export default productSlice.reducer

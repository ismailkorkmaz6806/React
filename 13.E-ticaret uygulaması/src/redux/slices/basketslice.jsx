import { createSlice } from '@reduxjs/toolkit'
import { productSlice } from './productslice';

const getBasketFromStorage = () => {
    // LocalStorage kontrolü
    if (typeof window !== "undefined" && localStorage.getItem("basket")) {
        return JSON.parse(localStorage.getItem("basket"));
    }
    return [];
}

const initialState = {
    products: getBasketFromStorage(),
}

const writeFromBasketToStorage = (basket) => {
    localStorage.setItem("basket", JSON.stringify(basket))
}

export const basketslice = createSlice({
    name: 'basket',
    initialState,
    reducers: {
        addTobasket: (state, action) => {
            // state.products artık bir dizi olduğu için .find düzgün çalışacaktır
            const findProduct = state.products.find((product) => product.id === action.payload.id);

            if (findProduct) {
                //daha önceden eklenmiştir
                const extractedproducts = state.products.filter((product) => product.id !== action.payload.id);
                findProduct.count = action.payload.count;
                state.products = [...extractedproducts, findProduct];
                writeFromBasketToStorage(state.products);
            } else {
                state.products = [...state.products, action.payload];
                writeFromBasketToStorage(state.products);
            }
        }
    }
})

export const { addTobasket } = basketslice.actions
export default basketslice.reducer
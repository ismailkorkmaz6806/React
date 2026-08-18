import { configureStore } from '@reduxjs/toolkit'
import appReducer from '../redux/slices/appslice'
import productReducer from '../redux/slices/productslice'
import basketReducer from '../redux/slices/basketslice'

export const store = configureStore({
    reducer: {
        app: appReducer,
        product: productReducer,
        basket: basketReducer,
    },
})
import { configureStore } from '@reduxjs/toolkit'
import todooReducer from '../redux/todoSlice';
export const store = configureStore({
    reducer: {
        todo: todooReducer
    },
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
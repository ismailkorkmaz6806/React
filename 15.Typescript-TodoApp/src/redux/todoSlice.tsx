import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { TodoİnitialState, TodoTypes } from '../types/Types'

const initialState: TodoİnitialState = {
    todos: []
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        createTodo: (state: TodoİnitialState, action: PayloadAction<TodoTypes>) => {
            state.todos = [...state.todos, action.payload];
        },
        removeTodoById: (state: TodoİnitialState, action: PayloadAction<number>) => {
            state.todos = [...state.todos.filter((todo: TodoTypes) => todo.id !== action.payload)]
        },
        uptadeTodo: (state: TodoİnitialState, action: PayloadAction<TodoTypes>) => {
            state.todos = [...state.todos.map((todo: TodoTypes) => todo.id !== action.payload.id ? todo : action.payload)]
        }
    }

})

export const { createTodo, removeTodoById, uptadeTodo } = todoSlice.actions

export default todoSlice.reducer
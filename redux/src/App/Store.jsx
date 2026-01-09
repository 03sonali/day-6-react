import { configureStore } from '@reduxjs/toolkit'
import ToDoReducer from '../Features/Todo/Todo'

export const store = configureStore({
  reducer: {
    toDo : ToDoReducer
  },
})
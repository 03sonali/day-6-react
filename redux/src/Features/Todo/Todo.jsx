import { createSlice } from '@reduxjs/toolkit';

export const toDoSlice = createSlice({
    name : 'toDo',
    initialState : {
        list : ["a", "b", "c"],
    },
    reducers:{
        addList:(state,action) => {
            state.list = [...state.list,action.payload]
        }
    }
})

export const {addList} = toDoSlice.actions

export default toDoSlice.reducer
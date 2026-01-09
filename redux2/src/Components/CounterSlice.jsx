import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
    name : 'counter',
    initialState : {
        value : 0,
        text : "Welcome to Redux"
    },
    reducers: {
        increment : (state) => {
            state.value += 1
        },
        decrement : (state) => {
            state.value -= 1
        },
        incrementByAmount : (state, action) => {
            state.value += action.payload
        },
        textChange : (state) => {
            state.text = "Welcome to React"
        },
    },
})

export const {increment, decrement, incrementByAmount, textChange} = counterSlice.actions

export const selectCount = (state) => state.counter.value

export default counterSlice.reducer
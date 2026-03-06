import { createSlice } from "@reduxjs/toolkit";

// Define Types or Interface
export interface CounterState{
    value: number
}
// 1. Define initialiState 
export const initialState: CounterState = {
    value: 0
}
// 2. Define Reducer
export const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        increment: (state) => {
            state.value += 1;
        },
        decrement: (state) => {
            state.value -= 1;
        }
    }   
})

// 3. Export Action and Reducer
export const { increment, decrement } = counterSlice.actions
export default counterSlice.reducer

import { createSlice } from "@reduxjs/toolkit";


const mistryslice = createSlice({
name:"mistry",
initialState:{
    registerdetails:[]
},
reducers:{
    ragisteruser:(state,action) =>{
        state.registerdetails.push(action.payload);
    }
}
})
export const {ragisteruser} = mistryslice.actions;
export default mistryslice.reducer;
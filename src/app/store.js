import { configureStore } from "@reduxjs/toolkit";
import mistrySlice from "../features/mistry/mistryslice";


const store = configureStore({
    reducer:{
        Mesan:mistrySlice
    }
})
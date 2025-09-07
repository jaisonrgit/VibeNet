import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/authSlice"
import themeSliceReducer from "./features/themeSlice"
const store = configureStore({
    reducer : {
        auth : authReducer,
        theme : themeSliceReducer
    }
})

export default store
import { createSlice } from "@reduxjs/toolkit";

function getMode(){
    if(!localStorage.getItem("theme")){
        localStorage.setItem("theme","dark")
        return localStorage.getItem("theme")
    }

    else{
        return localStorage.getItem("theme")
    }
}

const themeSlice = createSlice({
    name : "themeSlice",
    initialState : getMode(),
    reducers : {
       toggleMode : (state,{payload}) =>{
        localStorage.setItem("theme",payload)
        return payload
       }
    }
    
})


export const {toggleMode} = themeSlice.actions
export default themeSlice.reducer
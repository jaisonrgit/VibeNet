import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name : "authSlice",
    initialState : {
        authStatus : false,
        userData : null,
        userProfile : null
    },

    reducers : {
        login(state,action){
            state.authStatus = true
            state.userData = action.payload
        },

        logout(state,action){
            state.authStatus = false
            state.userData = null
        },

        setUserProfile(state,{payload}){
            state.userProfile = payload
        }
    }
})

export const {login,logout,setUserProfile} = authSlice.actions
export default authSlice.reducer
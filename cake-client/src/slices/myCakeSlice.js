import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios"

export const showCakesThunk = createAsyncThunk("MyCake/showCakesThunk", async() => {
    try{
        const myCakeData = await axios.get("http://localhost:7500/show_cakes")
        return (myCakeData.data)
    }catch(err){
        console.log(err)
    }
})



export const addCakeThunk = createAsyncThunk("MyCake/addCakeThunk", async() => {})


const myInitialState = {
    cakeData : [],
    loadingStatus : true,
    message : null
}

const myCakeSlice = createSlice(
    {
        name : "MyCake",
        initialState : myInitialState,
        reducers : {},
        
        extraReducers : (builder) => {
            
            builder.addCase(showCakesThunk.pending, (state, action) => {
                state.message = "Loading data from database ......"
            })
            builder.addCase(showCakesThunk.fulfilled, (state, action) => {
                state.message = null
                state.cakeData = action.payload
            })
            builder.addCase(showCakesThunk.rejected, (state, action) => {

            })
            
        }
    }
)

//export const {} = myCakeSlice.actions
export default myCakeSlice.reducer
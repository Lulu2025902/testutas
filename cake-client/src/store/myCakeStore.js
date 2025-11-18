import { configureStore } from "@reduxjs/toolkit";
import myCakeSlice from "../slices/myCakeSlice";

const myCakeStore = configureStore(
    {
        reducer : {
            cakeStore : myCakeSlice
        }
    }
)

export default myCakeStore
import mongoose from "mongoose";

mongoose.connect("mongodb+srv://studentUser:studentUser@cluster0.uqhgnwr.mongodb.net/Fall-25-26")

const myCakeSchema = new mongoose.Schema(
    {
        "cakeCode": String,
        "cakeName": String,
        "cakePrice": Number,
        "cakeImage": String
    }
)

const myCakeModel = new mongoose.model("cakes", myCakeSchema)

export default myCakeModel
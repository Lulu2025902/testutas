import express from "express"
import cors from "cors"
import myCakeModel from "./models/myModel.js"

const myCakeServer = new express()

myCakeServer.use(express.json())
myCakeServer.use(cors())

myCakeServer.listen(7500, ()=> {
    try{
        console.log("Cake Server Running !")
    }catch(err){
        console.log(err)
    }
})

myCakeServer.get("/show_cakes", async (req, res) => {
    try{
        const myResult = await myCakeModel.find()
        res.send(myResult)
    }catch(err){
        console.log(err)
    }
})


myCakeServer.post("/insert_cake", async(req, res) => {
    try{
        const newCakeData = {
            cakeCode : req.body.cakeCode,
            cakeName : req.body.cakeName,
            cakePrice : req.body.cakePrice,
            cakeImage : req.body.cakeImage
        }
        await myCakeModel.create(newCakeData)
        res.send("New Cake inserted !")
    }catch(err){
        console.log(err)
    }
})
const mongoose=require("mongoose")
 const carSchema=new mongoose.Schema({
    maker:String,
    model:String,
    year:Number,
    isGood:Boolean

 })
 const Car=mongoose.model("Car",carSchema)
 module.exports=Car
require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"])
const dotenv=require("dotenv")
dotenv.config()
const express= require("express")
const app =express()
app.use(express.urlencoded({ extended: false }))
const methodOverride = require("method-override")
app.use(methodOverride("_method")) 
const Car=require("./models/car")

const mongoose=require("mongoose")
mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on("connected",() => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}`)
})

app.get("/",(req,res)=>{
     res.render("index.ejs")
})
app.get("/cars",async(req,res)=>{
    const allcars=await Car.find({})
    res.render("cars/index.ejs",{cars:allcars})
})
app.get("/cars/new",(req,res)=>{
    res.render("cars/new.ejs")
})
app.post("/cars",async(req,res)=>{
    if(req.body.isGood==="on"){
        req.body.isGood=true
    }
    else{
        req.body.isGood=false
    }
    const creatCar=await Car.create(req.body)



    res.redirect("/cars")
})

app.get("/cars/:id",async(req,res)=>{
const findCar=await Car.findById(req.params.id)
res.render("cars/show.ejs", { car: findCar })

})

app.delete("/cars/:id",async(req,res)=>{
    await Car.findByIdAndDelete(req.params.id)
    res.redirect("/cars")
})
app.get("/cars/:id/edit", async (req, res) => {
  const foundCar = await Car.findById(req.params.id)
  res.render("cars/edit.ejs", { car: foundCar })
})
app.put("/cars/:id", async (req, res) => {
  if (req.body.isGood === "on") {
    req.body.isGood = true
  } else {
    req.body.isGood = false
  }
  await Car.findByIdAndUpdate(req.params.id, req.body)
  res.redirect(`/cars/${req.params.id}`)
})
app.listen(3000,()=>{
    console.log("working on the port 3000 ")
})
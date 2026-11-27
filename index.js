const express=require("express");
const app=express();
const port=8080;
const path=require("path");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));






app.get("/weather",async(req,res)=>{

try{
const api="https://api.weatherapi.com/v1/current.json?key=de4589ff24c74a01bf420630262411&q=nagpur&aqi=yes;"
const response=await fetch(api);

const data= await response.json();


console.log("server working well");
console.log(data.location.name);
res.render("index.ejs",{weather:data});

}catch(err){

console.log(err);
res.status(500).send("Weather data fetch failed")


}

})









app.listen(port,()=>{

    console.log(`server is listening at port ${port}`);
})
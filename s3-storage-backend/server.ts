import express from "express";


const app =  express();
const PORT = 3000;


app.get("/health" ,(req, res)=>{
  res.send("Server health is okay!!")  
})

app.listen(PORT, ()=>{
    console.log("Server running!!");
    
})

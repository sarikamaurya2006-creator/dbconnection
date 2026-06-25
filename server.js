const express=require("express");
const app=express();
const useRoute=require("../Backend/routes/userRoutes")
const connectDb=require("../Backend/config/db")
app.use(express.json());
app.get("/",(req,res)=>{
    app.send("Use this get method")
})
app.use("/api/v2/user",useRoute);
connectDb().then(()=>{
app.listen(5000,()=>{
    console.log("Server using port no:5000");
})

})



import express from "express";
const app = express()
app.use(express.json());
const userData = [
    {
        id: 106,
        name: "Abc",
        email: "cm@abes.call.in"
    }
];
app.get("/msg",(req,res)=>{
    res.status(200).json({"message": "This is welcome message from server"});
});
app.post("/msg",(req,res)=>{
    res.status(200).json({"message": "Data received successfully"});
});
app.put("/msg",(req,res)=>{
    res.status(200).json({"message": "Message updated successfully"});
});
app.delete("/msg",(req,res)=>{
    res.status(200).json({"message": "Message deleted successfully"});
});
app.post("/create",(req,res)=>{
   const{id,name,email}=req.body;
   const newUser={
    id:id,
    name:name,
    email:email
   }
   userData.push(newUser);
   res.status(201).json({"message": "user created successfully",newUser});
});

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});
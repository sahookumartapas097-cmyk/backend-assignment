const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Backend API is running ");
});

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("Database connected"))
.catch(err=>console.log(err));

app.use("/auth", require("./routes/auth"));
app.use("/tasks", require("./routes/tasks"));

app.listen(5000, ()=>{
console.log("Server running on port 5000");
});
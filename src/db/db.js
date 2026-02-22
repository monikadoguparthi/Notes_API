const mongoose = require("mongoose");

async function connectDB()
{
    await mongoose.connect("mongodb+srv://backend:backend_monika@backend-cluster.fwxgjrk.mongodb.net/database")
    console.log("Connected to DB"); 

}
module.exports = connectDB;
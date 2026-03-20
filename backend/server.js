const express = require('express');
const cors = require('cors');
const app = express();
const mongoose = require('mongoose')
const authRoutes = require('./routes/authRoutes');
const connectDB = require('./config/db');
const transactionRoutes = require('./routes/transactionRoutes');
const loanRoutes = require('./routes/loanRoutes');
const adminRoutes = require("./routes/adminRoutes");
const chatRoutes = require("./routes/chat");
const userRoutes = require("./routes/userRoutes");


//middleware

app.use(express.json());
app.use(cors());

//serve images
app.use("/uploads", express.static("uploads"));
 
//connect to MongoDB 
connectDB()

//API's

app.use("/api/auth",authRoutes);
app.use("/api/transactions",transactionRoutes);
app.use("/api/loans",loanRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/users", userRoutes);

//start the server

app.listen(5000, () => {
    console.log("Server running on the port 5000")
});


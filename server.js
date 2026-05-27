require("dotenv").config();

const express = require("express");

const app = express();

app.use(express.json());

/*
====================================
HOME ROUTE
====================================
*/

app.get("/", (req, res) => {
    res.send("Server is running successfully");
});

/*
====================================
STATUS ROUTE
====================================
*/

app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        message: "Server is working perfectly"
    });
});

/*
====================================
USER ROUTE
====================================
*/

app.get("/api/user", (req, res) => {
    res.json({
        name: "siri",
        age: 19,
        course: "BTech"
    });
});

/*
====================================
POST ROUTE
====================================
*/

app.post("/api/data", (req, res) => {

    const data = req.body;

    res.json({
        success: true,
        receivedData: data
    });
});

/*
====================================
PORT
====================================
*/

const PORT = process.env.PORT || 5000;

/*
====================================
SERVER LISTEN
====================================
*/

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
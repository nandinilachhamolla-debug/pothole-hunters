const express = require("express");
const cors = require("cors");

const app = express();

// ===============================
// Middleware
// ===============================

app.use(cors());
app.use(express.json());


// ===============================
// Test route
// ===============================

app.get("/", (req, res) => {
    res.send("🚧 Pothole Detection Server is running!");
});


// ===============================
// Store reports temporarily
// ===============================

let reports = [];


// ===============================
// Submit pothole report
// ===============================

app.post("/report", (req, res) => {

    const {
        road,
        description,
        latitude,
        longitude,
        photoName,
        createdAt
    } = req.body;


    // Validate required information

    if (
        !road ||
        !description ||
        latitude === undefined ||
        longitude === undefined
    ) {

        return res.status(400).json({
            success: false,
            message: "Missing required report information."
        });
    }


    // Create report

    const report = {

        id: reports.length + 1,

        road: road,

        description: description,

        latitude: latitude,

        longitude: longitude,

        photoName: photoName || null,

        createdAt:
            createdAt || new Date().toISOString()
    };


    // Save report

    reports.push(report);


    console.log(
        "🚧 New pothole report:",
        report
    );


    // Send response

    res.status(201).json({

        success: true,

        message:
            "Pothole report submitted successfully.",

        report: report
    });
});


// ===============================
// Get all reports
// ===============================

app.get("/reports", (req, res) => {

    res.json({
        success: true,
        reports: reports
    });
});


// ===============================
// Start server
// ===============================

const PORT =
    process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(
        `🚧 Server running on port ${PORT}`
    );

});
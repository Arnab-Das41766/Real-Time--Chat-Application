import dotenv from "dotenv";
import http from "http"; // Import HTTP module
import connectDB from "./db/index.js";
import { app } from "./app.js";
import { initSocket } from "./utils/socket.js"; // Import Socket.IO setup
import path from "path";
import express from "express";

// Load environment variables
dotenv.config({
    path: "./.env" // Ensure correct path
});

// Create HTTP Server
const server = http.createServer(app);

// code for deployment
if (process.env.NODE_ENV === "production") {
    const dirpath = path.resolve();
    app.use(express.static(path.join(dirpath, "src/Frontend/dist")));
    app.get("*", (req, res) => {
        res.sendFile(path.resolve(dirpath, "src/Frontend/dist", "index.html"));
    });
}

// Connect to MongoDB & Start Server with Socket.IO
connectDB()
    .then(() => {
        // Initialize Socket.IO
        const io = initSocket(server);

        const PORT = process.env.PORT || 8080;
        server.listen(PORT, () => {
            console.log(`✅ Server is running on port: ${PORT}`);
            console.log("✅ MongoDB Connected Successfully 🚀");
        });
    })
    .catch((error) => {
        console.log("❌ MongoDB Connection Failed:", error);
        process.exit(1); // Exit process if DB connection fails
    });




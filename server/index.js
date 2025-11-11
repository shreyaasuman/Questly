// Questly backend server
import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import userRouter from "./routes/user.js";

const app = express();
const prisma = new PrismaClient();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/users", userRouter);


// Example route - check server + DB connection
app.get("/api/test", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json({ message: "Questly backend connected successfully!", users });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database connection failed" });
  }
});

// Root route
app.get("/", (req, res) => {
  res.send("Questly Server is Running 🚀");
});

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Questly backend running on port ${PORT}`));

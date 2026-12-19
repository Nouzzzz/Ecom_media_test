import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://ecom-media-test-r8y5.vercel.app",
        "http://ecom-media-test.vercel.app/",
    ], 
    credentials: true
}));

app.use(express.json());

const port = process.env.PORT || 5000;

app.use("/products", productRoutes);
app.use("/auth", userRoutes);

app.listen(port, () => {
    console.log(`server running at ${port}`);
});

connectDB();

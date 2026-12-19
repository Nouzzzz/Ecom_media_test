import express from "express";
import upload from "../middleware/upload.js";

import {
    createProduct,
    getProducts
} from "../controller/productController.js";

const router = express.Router();

router.post(
    "/create",
    upload.single("image"),
    createProduct
);

router.get("/", getProducts);

export default router;

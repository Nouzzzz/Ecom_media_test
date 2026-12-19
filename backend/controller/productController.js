import Product from "../model/productModel.js";

export const createProduct = async (req, res) => {
    try {
        const { title, price } = req.body;

        const product = await Product.create({
            title,
            price,
            image: req.file.path,
        });

        res.status(201).json(product);

    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

export const getProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

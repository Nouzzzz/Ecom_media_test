# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.




import axios from "axios";
import { useState, useEffect } from "react";

const Home = () => {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState(null);
    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        try {
            const res = await axios.get(
                "http://localhost:5000/products"
            );
            setProducts(res.data);
        } catch (error) {
            console.log("Error fetching products:", error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("title", title);
        formData.append("price", price);
        formData.append("image", image);

        try {
            await axios.post(
                "http://localhost:5000/products/create",
                formData
            );

            alert("Product Created");

            setTitle("");
            setPrice("");
            setImage(null);

            fetchProducts();

        } catch (error) {
            console.log(error);
            alert("Product creation failed");
        }
    };

    return (
        <div>
            <h2>Create Product</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                        setImage(e.target.files[0])
                    }
                    required
                />

                <button type="submit">Create</button>
            </form>

            <hr />

            <h2>All Products</h2>

            <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "20px"
            }}>
                {products.map((product) => (
                    <div
                        key={product._id}
                        style={{
                            border: "1px solid gray",
                            padding: "15px",
                            width: "200px"
                        }}
                    >
                        <h3>{product.title}</h3>

                        <p>Price: ₹{product.price}</p>

                        <img
                            src={`http://localhost:5000/${product.image}`}
                            alt={product.title}
                            width="150"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;

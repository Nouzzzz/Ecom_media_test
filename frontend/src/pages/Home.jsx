import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import API from "../api/axios";

const Home = () => {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState(null);
    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        try {
            const res = await API.get("/products");
            setProducts(res.data);
        } catch (error) {
            console.log(error);
            toast.error("Failed to fetch products");
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title || !price || !image) {
            toast.error("Please fill all fields");
            return;
        }

        const formData = new FormData();
        formData.append("title", title);
        formData.append("price", price);
        formData.append("image", image);

        try {
            await API.post("/products/create", formData);

            toast.success("Product Created Successfully!");

            setTitle("");
            setPrice("");
            setImage(null);

            e.target.reset();

            fetchProducts();

        } catch (error) {
            console.log(error);
            toast.error(
                error.response?.data?.message || "Product creation failed!"
            );
        }
    };

    return (
        <div className="p-5 bg-amber-50">

            <Toaster position="top-center" />

            <form
                className="p-3 flex flex-col gap-3"
                onSubmit={handleSubmit}
            >
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                />

                <button type="submit">
                    Add Product
                </button>
            </form>

            <h2 className="text-2xl mt-5">
                All Products
            </h2>

            <div className="grid grid-cols-3 gap-5 mt-5">

                {products.map((product) => (
                    <div
                        key={product._id}
                        className="border p-3 rounded-lg"
                    >
                        <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-48 object-cover"
                        />

                        <h3 className="text-xl font-bold">
                            {product.title}
                        </h3>

                        <p className="text-lg">
                            ₹{product.price}
                        </p>
                    </div>
                ))}

            </div>

        </div>
    );
};

export default Home;










// import axios from "axios";
// import { useState, useEffect } from "react";
// import toast, { Toaster } from "react-hot-toast";

// const Home = () => {
//     const [title, setTitle] = useState("");
//     const [price, setPrice] = useState("");
//     const [image, setImage] = useState(null);
//     const [products, setProducts] = useState([]);

//     const fetchProducts = async () => {
//         try {
//             const res = await axios.get(
//                 `${import.meta.env.VITE_API_URL}/products`
//             );
//             setProducts(res.data);
//         } catch (error) {
//             console.log(error);
//             toast.error("Failed to fetch products");
//         }
//     };

//     useEffect(() => {
//         fetchProducts();
//     }, []);

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         if (!title || !price || !image) {
//             toast.error("Please fill all fields");
//             return;
//         }

//         const formData = new FormData();
//         formData.append("title", title);
//         formData.append("price", price);
//         formData.append("image", image);

//         try {
//             await axios.post(
//                   `${import.meta.env.VITE_API_URL}/products/create`,
//                 formData
//             );

//             toast.success("Product Created Successfully!");

//             setTitle("");
//             setPrice("");
//             setImage(null);

//             e.target.reset();

//             fetchProducts();

//         } catch (error) {
//             console.log(error);
//             toast.error(
//                 error.response?.data?.message || "Product creation failed!"
//             );
//         }
//     };

//     return (
//         <div className="p-5 bg-amber-50 ">

//             <Toaster
//                 position="top-center"
//             />

//             <form
//                 className="p-3 flex flex-col gap-3"
//                 onSubmit={handleSubmit}
//             >

//                 <input
//                     type="text"
//                     placeholder="Title"
//                     value={title}
//                     onChange={(e) => setTitle(e.target.value)}
//                 />

//                 <input
//                     type="number"
//                     placeholder="Price"
//                     value={price}
//                     onChange={(e) => setPrice(e.target.value)}
//                 />

//                 <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => setImage(e.target.files[0])}
//                 />

//                 <button type="submit">
//                     Add Product
//                 </button>

//             </form>

//             <h2 className="text-2xl mt-5">
//                 All Products
//             </h2>

//             <div className="grid grid-cols-3 gap-5 mt-5">

//                 {products.map((product) => (
//                     <div
//                         key={product._id}
//                         className="border p-3 rounded-lg"
//                     >
//                         <img
//                             src={product.image}
//                             alt={product.title}
//                             className="w-full h-48 object-cover"
//                         />

//                         <h3 className="text-xl font-bold">
//                             {product.title}
//                         </h3>

//                         <p className="text-lg">
//                             ₹{product.price}
//                         </p>
//                     </div>
//                 ))}

//             </div>

//         </div>
//     );
// };

// export default Home;

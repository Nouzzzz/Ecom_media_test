import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./src/features/authSlice.js";
import productReducer from "./src/features/productSlice.js";

const store = configureStore({
    reducer: {
        auth: authReducer,
        products: productReducer
    }
});

export default store;

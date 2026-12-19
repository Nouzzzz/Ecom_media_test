import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api/axios";

const readStoredJSON = (key) => {
    try {
        return JSON.parse(localStorage.getItem(key));
    } catch {
        return null;
    }
};

export const registerUser = createAsyncThunk(
    "auth/register",
    async (data, { rejectWithValue }) => {
        try {
            const response = await API.post("/auth/register", data);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Registration failed. Please try again.");
        }
    }
);

export const loginUser = createAsyncThunk(
    "auth/login",
    async (data, { rejectWithValue }) => {
        try {
            const response = await API.post("/auth/login", data);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Login failed. Please try again.");
        }
    }
);

const initialState = {
    user: readStoredJSON("user"),
    token: readStoredJSON("token"),
    loading: false,
    error: null
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.error = null;
            localStorage.removeItem("user");
            localStorage.removeItem("token");
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message;
            })
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.token = action.payload.token;
                state.user = action.payload.user;
                localStorage.setItem("token", JSON.stringify(state.token));
                localStorage.setItem("user", JSON.stringify(state.user));
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message;
            });
    }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;

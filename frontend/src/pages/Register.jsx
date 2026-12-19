import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../features/authSlice";
import toast, { Toaster } from "react-hot-toast";

const initialFormState = { username: "", email: "", password: "" };

const Register = () => {
    const dispatch = useDispatch();
    const loading = useSelector((state) => state.auth.loading);
    const [formdata, setFormdata] = useState(initialFormState);

    const handleInput = (event) => {
        const { name, value } = event.target;
        setFormdata((previous) => ({ ...previous, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const result = await dispatch(registerUser(formdata)).unwrap();
            toast.success(result.message || "Registration successful");
            setFormdata(initialFormState);
        } catch (error) {
            toast.error(typeof error === "string" ? error : "Registration failed");
        }
    };

    return (
        <div>
            <Toaster position="top-center" />
            <form className="p-3 flex flex-col gap-3" onSubmit={handleSubmit}>
                <input name="username" value={formdata.username} onChange={handleInput} type="text" placeholder="Enter username" required />
                <input name="email" value={formdata.email} onChange={handleInput} type="email" placeholder="Enter email" required />
                <input name="password" value={formdata.password} onChange={handleInput} type="password" placeholder="Enter password (minimum 6 characters)" minLength={6} required />
                <button type="submit" disabled={loading}>{loading ? "Registering..." : "Register"}</button>
            </form>
        </div>
    );
};

export default Register;

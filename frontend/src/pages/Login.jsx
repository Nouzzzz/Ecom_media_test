import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../features/authSlice";
import toast, { Toaster } from "react-hot-toast";

const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user, token, loading } = useSelector((state) => state.auth);
    const [formdata, setFormdata] = useState({ email: "", password: "" });

    useEffect(() => {
        if (user && token) navigate("/", { replace: true });
    }, [user, token, navigate]);

    const handleInput = (event) => {
        const { name, value } = event.target;
        setFormdata((previous) => ({ ...previous, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const result = await dispatch(loginUser(formdata)).unwrap();
            toast.success(result.message || "Login successful");
            navigate("/", { replace: true });
        } catch (error) {
            toast.error(typeof error === "string" ? error : "Login failed");
        }
    };

    return (
        <div>
            <Toaster position="top-center" />
            <form className="p-3 flex flex-col gap-3" onSubmit={handleSubmit}>
                <input name="email" value={formdata.email} onChange={handleInput} type="email" placeholder="Enter email" required />
                <input name="password" value={formdata.password} onChange={handleInput} type="password" placeholder="Enter password" required />
                <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
            </form>
        </div>
    );
};

export default Login;

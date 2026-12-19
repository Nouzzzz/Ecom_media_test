import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../features/authSlice';

const initialFormState = {
    username: "",
    email: "",
    password: ""
};

const Register = () => {
    const dispatch = useDispatch();
    const user = useSelector((s) => s.auth);

    const [formdata, setFormdata] = useState(initialFormState);

    const handleInput = (e) => {
        const { name, value } = e.target;
        setFormdata((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await dispatch(registerUser(formdata)).unwrap();
            
            setFormdata(initialFormState);
        } catch (err) {
            console.error("Registration failed:", err);
        }
    };

    return (
        <div>
            <form className='p-3 flex flex-col' onSubmit={handleSubmit}>
                <input name="username" value={formdata.username} onChange={handleInput} type="text" placeholder="Enter username" />
                <input name="email" value={formdata.email} onChange={handleInput} type="email" placeholder="Enter email" />
                <input name="password" value={formdata.password} onChange={handleInput} type="password" placeholder="Enter password" />

                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Register;

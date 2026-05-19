import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import API from "../services/api";


function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");


    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await API.post(

                "/auth/login",

                {
                    email,
                    password
                }

            );

            localStorage.setItem(

                "token",
                response.data.token

            );

            navigate("/dashboard");

        }

        catch(error) {

            alert("Invalid Credentials");

        }

    };


    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">

                <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">

                    Welcome Back

                </h1>

                <form onSubmit={handleLogin}>

                    <input

                        type="email"

                        placeholder="Enter Email"

                        className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"

                        onChange={(e) =>
                            setEmail(e.target.value)
                        }

                    />

                    <input

                        type="password"

                        placeholder="Enter Password"

                        className="w-full border border-gray-300 rounded-lg p-3 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"

                        onChange={(e) =>
                            setPassword(e.target.value)
                        }

                    />

                    <button

                        type="submit"

                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition duration-300"

                    >

                        Login

                    </button>

                </form>

                <p className="text-center mt-6 text-gray-600">

                    New User?

                    <Link

                        to="/register"

                        className="text-blue-600 font-semibold ml-2"

                    >

                        Register

                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Login;
import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import API from "../services/api";


function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");


    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            await API.post(

                "/auth/register",

                {
                    name,
                    email,
                    password
                }

            );

            alert("Registration Successful");

            navigate("/");

        }

        catch(error) {

            alert("Registration Failed");

        }

    };


    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">

                <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">

                    Create Account

                </h1>

                <form onSubmit={handleRegister}>

                    <input

                        type="text"

                        placeholder="Enter Name"

                        className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"

                        onChange={(e) =>
                            setName(e.target.value)
                        }

                    />

                    <input

                        type="email"

                        placeholder="Enter Email"

                        className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"

                        onChange={(e) =>
                            setEmail(e.target.value)
                        }

                    />

                    <input

                        type="password"

                        placeholder="Enter Password"

                        className="w-full border border-gray-300 rounded-lg p-3 mb-6 focus:outline-none focus:ring-2 focus:ring-green-500"

                        onChange={(e) =>
                            setPassword(e.target.value)
                        }

                    />

                    <button

                        type="submit"

                        className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition duration-300"

                    >

                        Register

                    </button>

                </form>

                <p className="text-center mt-6 text-gray-600">

                    Already have an account?

                    <Link

                        to="/"

                        className="text-blue-600 font-semibold ml-2"

                    >

                        Login

                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Register;
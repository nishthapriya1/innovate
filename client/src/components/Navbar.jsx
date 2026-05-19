import { useNavigate } from "react-router-dom";


function Navbar() {

    const navigate = useNavigate();


    const logoutHandler = () => {

        localStorage.removeItem("token");

        navigate("/");

    };


    return (

        <div className="bg-white shadow flex justify-between items-center px-8 py-4">

            <h1 className="text-2xl font-bold">

                Dashboard

            </h1>

            <button

                onClick={logoutHandler}

                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"

            >

                Logout

            </button>

        </div>

    );

}

export default Navbar;
import {

    NavLink

} from "react-router-dom";


function Sidebar() {

    return (

        <div className="w-64 h-screen bg-gray-900 text-white fixed">

            <div className="p-6 text-3xl font-bold border-b border-gray-700">

                InstituteHub

            </div>

            <ul className="p-4 space-y-4">

                <li>

                    <NavLink

                        to="/dashboard"

                        className={({ isActive }) =>

                            `block p-3 rounded-lg transition ${
                                isActive
                                ? "bg-blue-600"
                                : "hover:bg-gray-700"
                            }`

                        }

                    >

                        Dashboard

                    </NavLink>

                </li>

                <li>

                    <NavLink

                        to="/events"

                        className={({ isActive }) =>

                            `block p-3 rounded-lg transition ${
                                isActive
                                ? "bg-blue-600"
                                : "hover:bg-gray-700"
                            }`

                        }

                    >

                        Events

                    </NavLink>

                </li>

                <li>

                    <NavLink

                        to="/tasks"

                        className={({ isActive }) =>

                            `block p-3 rounded-lg transition ${
                                isActive
                                ? "bg-blue-600"
                                : "hover:bg-gray-700"
                            }`

                        }

                    >

                        Tasks

                    </NavLink>

                </li>

                <li>

                    <NavLink

                        to="/resources"

                        className={({ isActive }) =>

                            `block p-3 rounded-lg transition ${
                                isActive
                                ? "bg-blue-600"
                                : "hover:bg-gray-700"
                            }`

                        }

                    >

                        Resources

                    </NavLink>

                </li>

            </ul>

        </div>

    );

}

export default Sidebar;
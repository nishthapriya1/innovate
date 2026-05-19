import { useEffect, useState } from "react";

import Layout from "../components/Layout";

import API from "../services/api";


function Tasks() {

    const [tasks, setTasks] = useState([]);

    const [title, setTitle] = useState("");

    const [description, setDescription] = useState("");


    const fetchTasks = async () => {

        try {

            const response = await API.get("/tasks");

            setTasks(response.data);

        }

        catch(error) {

            console.log(error);

        }

    };


    useEffect(() => {

        fetchTasks();

    }, []);


    const createTask = async (e) => {

        e.preventDefault();

        try {

            await API.post("/tasks", {

                title,
                description

            });

            fetchTasks();

        }

        catch(error) {

            console.log(error);

        }

    };


    return (

        <Layout>

            <h1 className="text-4xl font-bold mb-8">

                Tasks

            </h1>

            <form
                onSubmit={createTask}
                className="bg-white p-6 rounded-2xl shadow-md mb-8"
            >

                <div className="grid grid-cols-2 gap-4">

                    <input
                        type="text"
                        placeholder="Task Title"
                        className="border p-3 rounded-lg"
                        onChange={(e) =>
                            setTitle(e.target.value)
                        }
                    />

                    <input
                        type="text"
                        placeholder="Description"
                        className="border p-3 rounded-lg"
                        onChange={(e) =>
                            setDescription(e.target.value)
                        }
                    />

                </div>

                <button
                    className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition"
                >

                    Create Task

                </button>

            </form>

            <div className="grid grid-cols-2 gap-6">

                {

                    tasks.map((task) => (

                        <div
                            key={task._id}
                            className="bg-white p-6 rounded-2xl shadow-md"
                        >

                            <h2 className="text-2xl font-bold">

                                {task.title}

                            </h2>

                            <p className="text-gray-600 mt-2">

                                {task.description}

                            </p>

                            <p className="mt-2">

                                Status: {task.status}

                            </p>

                        </div>

                    ))

                }

            </div>

        </Layout>

    );

}

export default Tasks;
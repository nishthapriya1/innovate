import { useEffect, useState } from "react";

import Layout from "../components/Layout";

import API from "../services/api";


function Resources() {

    const [resources, setResources] = useState([]);

    const [name, setName] = useState("");

    const [type, setType] = useState("");


    const fetchResources = async () => {

        try {

            const response = await API.get("/resources");

            setResources(response.data);

        }

        catch(error) {

            console.log(error);

        }

    };


    useEffect(() => {

        fetchResources();

    }, []);


    const createResource = async (e) => {

        e.preventDefault();

        try {

            await API.post("/resources", {

                name,
                type

            });

            fetchResources();

        }

        catch(error) {

            console.log(error);

        }

    };


    return (

        <Layout>

            <h1 className="text-4xl font-bold mb-8">

                Resources

            </h1>

            <form
                onSubmit={createResource}
                className="bg-white p-6 rounded-2xl shadow-md mb-8"
            >

                <div className="grid grid-cols-2 gap-4">

                    <input
                        type="text"
                        placeholder="Resource Name"
                        className="border p-3 rounded-lg"
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                    />

                    <input
                        type="text"
                        placeholder="Resource Type"
                        className="border p-3 rounded-lg"
                        onChange={(e) =>
                            setType(e.target.value)
                        }
                    />

                </div>

                <button
                    className="mt-6 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition"
                >

                    Add Resource

                </button>

            </form>

            <div className="grid grid-cols-2 gap-6">

                {

                    resources.map((resource) => (

                        <div
                            key={resource._id}
                            className="bg-white p-6 rounded-2xl shadow-md"
                        >

                            <h2 className="text-2xl font-bold">

                                {resource.name}

                            </h2>

                            <p className="mt-2">

                                Type: {resource.type}

                            </p>

                            <p className="mt-2">

                                Available:
                                {
                                    resource.availability
                                    ? " Yes"
                                    : " No"
                                }

                            </p>

                        </div>

                    ))

                }

            </div>

        </Layout>

    );

}

export default Resources;
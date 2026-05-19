import { useEffect, useState } from "react";

import Layout from "../components/Layout";

import API from "../services/api";


function Events() {

    const [events, setEvents] = useState([]);

    const [title, setTitle] = useState("");

    const [description, setDescription] = useState("");

    const [date, setDate] = useState("");

    const [venue, setVenue] = useState("");


    const fetchEvents = async () => {

        try {

            const response = await API.get("/events");

            setEvents(response.data);

        }

        catch(error) {

            console.log(error);

        }

    };


    useEffect(() => {

        fetchEvents();

    }, []);


    const createEvent = async (e) => {

        e.preventDefault();

        try {

            await API.post("/events", {

                title,
                description,
                date,
                venue

            });

            fetchEvents();

        }

        catch(error) {

            console.log(error);

        }

    };


    return (

        <Layout>

            <h1 className="text-4xl font-bold mb-8">

                Events

            </h1>

            <form
                onSubmit={createEvent}
                className="bg-white p-6 rounded-2xl shadow-md mb-8"
            >

                <div className="grid grid-cols-2 gap-4">

                    <input
                        type="text"
                        placeholder="Title"
                        className="border p-3 rounded-lg"
                        onChange={(e) =>
                            setTitle(e.target.value)
                        }
                    />

                    <input
                        type="text"
                        placeholder="Venue"
                        className="border p-3 rounded-lg"
                        onChange={(e) =>
                            setVenue(e.target.value)
                        }
                    />

                    <input
                        type="date"
                        className="border p-3 rounded-lg"
                        onChange={(e) =>
                            setDate(e.target.value)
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
                    className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
                >

                    Create Event

                </button>

            </form>

            <div className="grid grid-cols-2 gap-6">

                {

                    events.map((event) => (

                        <div
                            key={event._id}
                            className="bg-white p-6 rounded-2xl shadow-md"
                        >

                            <h2 className="text-2xl font-bold">

                                {event.title}

                            </h2>

                            <p className="text-gray-600 mt-2">

                                {event.description}

                            </p>

                            <p className="mt-2">

                                Venue: {event.venue}

                            </p>

                        </div>

                    ))

                }

            </div>

        </Layout>

    );

}

export default Events;
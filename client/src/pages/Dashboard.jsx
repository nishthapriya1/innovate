import { useEffect, useState } from "react";

import Layout from "../components/Layout";

import DashboardCard from "../components/DashboardCard";

import API from "../services/api";

import { FaUsers, FaCalendarAlt, FaTasks, FaBook} from "react-icons/fa";


function Dashboard() {

    const [stats, setStats] = useState({});


    const fetchStats = async () => {

        try {

            const response = await API.get(
                "/dashboard/stats"
            );

            setStats(response.data);

        }

        catch(error) {

            console.log(error);

        }

    };


    useEffect(() => {

        fetchStats();

    }, []);


  return (

    <Layout>

        <h1 className="text-4xl font-bold mb-8">

            Dashboard Overview

        </h1>

        <div className="grid grid-cols-4 gap-6">

            <DashboardCard

                title="Total Users"

                value={stats.totalUsers}

                icon={<FaUsers />}

                color="text-blue-500"

            />

            <DashboardCard

                title="Total Events"

                value={stats.totalEvents}

                icon={<FaCalendarAlt />}

                color="text-green-500"

            />

            <DashboardCard

                title="Total Tasks"

                value={stats.totalTasks}

                icon={<FaTasks />}

                color="text-yellow-500"

            />

            <DashboardCard

                title="Pending Tasks"

                value={stats.pendingTasks}

                icon={<FaBook />}

                color="text-red-500"

            />

        </div>

    </Layout>

);

}

export default Dashboard;
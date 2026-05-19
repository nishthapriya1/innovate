function DashboardCard({

    title,

    value,

    icon,

    color

}) {

    return (

        <div className="bg-white rounded-2xl shadow-md p-6 flex items-center justify-between">

            <div>

                <h2 className="text-gray-500 text-lg">

                    {title}

                </h2>

                <p className="text-4xl font-bold mt-2">

                    {value}

                </p>

            </div>

            <div className={`text-5xl ${color}`}>

                {icon}

            </div>

        </div>

    );

}

export default DashboardCard;
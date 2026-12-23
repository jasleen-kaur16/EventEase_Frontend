
import { Link } from "react-router-dom";
import DashboardLayout from "./DashboardLayout";

function CitizenDashboard() {

    return (

            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold text-blue-900">
                    Welcome to EventEase!
                </h1>

                <p className="text-gray-500 mt-2">
                    Discover services and find the right vendors for your events.
                </p>

                {/* Explore section */}
                <div className="mt-10 bg-gradient-to-r from-blue-700 to-purple-500
                    rounded-2xl p-8 md:p-10 text-white shadow-lg">

                    <h2 className="text-2xl font-bold">
                        Planning an Event?
                    </h2>

                    <p className="mt-3 text-purple-100 max-w-xl">
                        Explore vendors based on your city, event and required services.
                    </p>

                    <Link
                        to="/search-services"
                        className="inline-block mt-6 bg-white text-blue-700
                        px-6 py-3 rounded-xl font-semibold hover:bg-purple-100 transition"
                    >
                        Explore Vendors →
                    </Link>

                </div>

            </div>
    );
}

export default CitizenDashboard;

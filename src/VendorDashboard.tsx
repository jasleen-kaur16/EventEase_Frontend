
import { Link } from "react-router-dom";

function VendorDashboard() {

    return (
      

            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold text-blue-900">
                    Welcome to Your Dashboard!
                </h1>

                <p className="text-gray-500 mt-2">
                    Manage your business information on EventEase.
                </p>

                {/* Main section */}
                <div className="mt-10 bg-gradient-to-r from-blue-700 to-purple-500
                    rounded-2xl p-8 md:p-10 text-white shadow-lg">

                    <h2 className="text-2xl font-bold">
                        Grow Your Business with EventEase
                    </h2>

                    <p className="mt-3 text-blue-100 max-w-xl">
                        Keep your business profile and services updated so citizens
                        can discover your offerings.
                    </p>

                    <Link
                        to="/vendor-registration?mode=edit"
                        className="inline-block mt-6 bg-white text-blue-700
                        px-6 py-3 rounded-xl font-semibold hover:bg-blue-100 transition"
                    >
                        Manage Business Profile →
                    </Link>
                    

                </div>

            </div>

    );
}

export default VendorDashboard;

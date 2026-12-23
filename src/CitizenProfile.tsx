
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const API_URL=import.meta.env.VITE_API_URL;

interface Citizen {
    emailid: string;
    acardno: string;
    name: string;
    dob: string;
    gender: string;
    address: string;
    city: string;
    contact: string;
}

function CitizenProfile() {

    const [citizen, setCitizen] = useState<Citizen | null>(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    useEffect(() => {

        let token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        try {
            let tokenData = token.split(".")[1];

            tokenData = tokenData.replace(/-/g, "+").replace(/_/g, "/");
            tokenData += "=".repeat((4 - tokenData.length % 4) % 4);

            let user = JSON.parse(atob(tokenData));

            if (user.utype !== "Citizen" || !user.emailid) {
                navigate("/login");
                return;
            }

            axios.get(`${API_URL}/citizen/fetch`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
                .then((res) => {
                    if (res.data.status && res.data.msg) {
                        setCitizen(res.data.msg);
                    } else {
                        setMessage("Citizen profile not found.");
                    }
                })
                .catch((err) => {
                    console.log(err);
                    setMessage("Unable to fetch profile details.");
                })
                .finally(() => {
                    setLoading(false);
                });

        } catch (err) {
            localStorage.removeItem("token");
            navigate("/login");
        }

    }, [navigate]);

    if (loading) {
        return <div className="p-10 text-center">Loading profile...</div>;
    }

    return (
        <div className="min-h-screen bg-purple-50 p-6">

            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">

                <h1 className="text-3xl font-bold text-purple-900">
                    My Profile
                </h1>

                <p className="text-gray-500 mt-2 mb-8">
                    Your registered personal details.
                </p>

                {message && (
                    <p className="text-red-600 mb-5">{message}</p>
                )}

                {citizen && (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {[
                                ["Email ID", citizen.emailid],
                                ["Aadhaar Number", citizen.acardno],
                                ["Name", citizen.name],
                                ["Date of Birth", citizen.dob],
                                ["Gender", citizen.gender],
                                ["Contact Number", citizen.contact],
                                ["City", citizen.city],
                                ["Address", citizen.address]
                            ].map(([label, value]) => (
                                <div key={label}>
                                    <p className="text-sm text-gray-500 mb-1">
                                        {label}
                                    </p>
                                    <p className="font-semibold text-purple-900
                                        bg-purple-50 p-3 rounded-lg">
                                        {value || "Not available"}
                                    </p>
                                </div>
                            ))}

                        </div>

                        <button
                            onClick={() => navigate("/citizen", {
                                state: { emailid: citizen.emailid }
                            })}
                            className="mt-8 bg-purple-700 text-white px-7 py-3
                            rounded-xl font-semibold hover:bg-purple-800">
                            Edit Profile
                        </button>
                    </>
                )}

                <button
                    onClick={() => navigate("/citizen-dashboard")}
                    className="mt-8 ml-3 border border-purple-300 text-purple-700
                    px-7 py-3 rounded-xl font-semibold hover:bg-purple-50"
                >
                    Back to Dashboard
                </button>

            </div>
        </div>
    );
}

export default CitizenProfile;

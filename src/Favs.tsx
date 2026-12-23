
import { useState, useEffect } from "react";
import axios from "axios";
const API_URL=import.meta.env.VITE_API_URL;

interface Vendor {
    _id: string;
    emailid: string;
    business?: string;
    name?: string;
    contact?: string;
    area?: string;
    address?: string;
    city?: string;
    estd?: string;
    selcate?: string[];
    website?: string;
    insta?: string;
    shoppicurl?: string;
    certpicurl?: string;
}

function Favs() {
    const [vendors, setVendors] = useState<Vendor[]>([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    let [ratings, setRatings] = useState<{ [key: string]: number }>({});

    const handleRating = (vendoremail: string, rating: number) => {
    setRatings((prev) => ({
        ...prev,
        [vendoremail]: rating
    }));
};

function saveRating(vendoremail: string) {

    if (!ratings[vendoremail]) {
        alert("Please select a rating first.");
        return;
    }

    let token = localStorage.getItem("token");

    if (!token) {
        alert("Please login first.");
        return;
    }

    axios.post(
        `${API_URL}/ratings/save-rating`,
        {
            vendoremail: vendoremail,
            rating: ratings[vendoremail]
        },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )
    .then((res) => {

        if (res.data.status) {
            alert("Rating saved successfully!");
        }
        else {
            alert(res.data.msg || "Unable to save rating.");
        }

    })
    .catch((err) => {
        console.log("Save rating error:", err);
        alert("Error while saving rating. Please login again.");
    });
}



    function showFavs() {
    setLoading(true);
    setMessage("");
    setVendors([]);

    axios.get(`${API_URL}/favs/show-favs`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    })
    .then((res) => {
        if (res.data.status) {
            setVendors(res.data.msg);

            if (res.data.msg.length === 0) {
                setMessage("No favourite vendors found.");
            }
        } else {
            setMessage(res.data.msg || "Unable to load favourites.");
        }
    })
    .catch((err) => {
        console.log("Favourite vendors error:", err);
        setMessage("Unable to load favourites. Please login again if your session has expired.");
    })
    .finally(() => setLoading(false));
}
useEffect(() => {showFavs();}, []);


    function removeFav(vendoremail: string) {
    axios.delete(`${API_URL}/favs/remove-fav`, {
        data: {
            vendoremail: vendoremail
        },
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    })
    .then((res) => {
        if (res.data.status) {
            setVendors((prev) =>
                prev.filter((vendor) => vendor.emailid !== vendoremail)
            );
            setMessage("Vendor removed from favourites.");
        } else {
            setMessage(res.data.msg || "Unable to remove favourite.");
        }
    })
    .catch((err) => {
        console.log("Remove favourite error:", err);
        setMessage("Unable to remove favourite.");
    });
}

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-800">
                        My Favourites ♥
                    </h1>
                    <p className="mt-2 text-sm text-slate-500">
                        View your saved vendors in one place.
                    </p>
                </div>

                {/* Message */}
                {message && (
                    <p className="mb-6 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                        {message}
                    </p>
                )}

                {/* Favourite vendor cards */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {vendors.map((item) => (
                        <div
                            key={item._id}
                            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            {item.shoppicurl ? (
                                <img
                                    src={item.shoppicurl}
                                    alt={item.business || item.name || "Vendor"}
                                    className="h-44 w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-44 items-center justify-center bg-slate-100 text-sm text-slate-400">
                                    No shop image available
                                </div>
                            )}

                            <div className="p-5">
                                <h2 className="text-xl font-bold text-slate-800">
                                    {item.business || item.name || "Vendor"}
                                </h2>

                                {item.business && item.name && (
                                    <p className="mt-1 text-sm text-slate-500">
                                        Owner: {item.name}
                                    </p>
                                )}

                                <p className="mt-3 text-sm text-slate-600">
                                    📍 {[item.area, item.city].filter(Boolean).join(", ")}
                                </p>

                                {item.address && (
                                    <p className="mt-1 text-sm text-slate-500">
                                        {item.address}
                                    </p>
                                )}

                                {item.estd && (
                                    <p className="mt-2 text-sm text-slate-500">
                                        Established: {item.estd}
                                    </p>
                                )}

                                <div className="mt-4 flex flex-wrap gap-2">
                                    {item.selcate?.map((category) => (
                                        <span
                                            key={category}
                                            className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
                                        >
                                            {category}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                                    {item.contact && <p>☎ {item.contact}</p>}
                                    {item.emailid && (
                                        <p className="break-all">✉ {item.emailid}</p>
                                    )}
                                    {item.website && (
                                        <p className="break-all">Website: {item.website}</p>
                                    )}
                                    {item.insta && (
                                        <p>
                                            Instagram:{" "}
                                            {item.insta.startsWith("http")
                                                ? item.insta.split("/").filter(Boolean).pop()
                                                : item.insta}
                                        </p>
                                    )}
                                </div>

                                {item.certpicurl && (
                                    <a
                                        href={item.certpicurl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-4 block text-sm font-medium text-emerald-700 hover:underline"
                                    >
                                        View Certificate
                                    </a>
                                )}
                                  <button
                                type="button"
                                onClick={() => removeFav(item.emailid)}
                                title="Remove from favourites"
                                className="mt-3 flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                            >
                                <span className="text-lg">♥</span>
                                Remove from Favourites
                            </button>
                             <div className="mt-3">
    <p className="font-semibold">Rate this vendor:</p>

    <div className="flex gap-2 mt-2">
        {[1, 2, 3, 4, 5].map((star) => (
            <button
                key={star}
                type="button"
                onClick={() => handleRating(item.emailid, star)}
                className={`text-3xl ${
                    star <= (ratings[item.emailid] || 0)
                        ? "text-yellow-400"
                        : "text-gray-300"
                }`}
            >
                ★
            </button>
        ))}
    </div>

    <button
        type="button"
        onClick={() => saveRating(item.emailid)}
        className="mt-2 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
    >
        Submit Rating
    </button>
</div>
                            </div>
                          
                          
                        </div>

                    ))}


                   

                </div>
                
            </div>
        </div>
    );
}

export default Favs;


import { useEffect, useState } from "react";
import axios from "axios";
const API_URL=import.meta.env.VITE_API_URL;

const API = `${API_URL}/vendor`;

interface Vendor {
    emailid: string;
    name: string;
    contact: string;
    business: string;
    area: string;
    address: string;
    city: string;
    estd: string;
    selcate: string[];
    website: string;
    insta: string;
    shoppicurl?: string;
    certpicurl?: string;
}

export default function VendorProfile() {

    const [vendor, setVendor] = useState<Vendor | null>(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {

        const token = localStorage.getItem("token");

        axios.get(`${API}/fetch`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        .then((res) => {

            if (res.data.status) {

                const data = res.data.msg;

                setVendor({
                    ...data,
                    selcate: Array.isArray(data.selcate)
                        ? data.selcate
                        : typeof data.selcate === "string"
                            ? data.selcate.split(",").filter(Boolean)
                            : []
                });

            } else {
                setMessage("Business profile not found.");
            }

        })
        .catch((error) => {
            console.log(error);
            setMessage("Unable to load business profile.");
        })
        .finally(() => {
            setLoading(false);
        });

    }, []);

    if (loading) {
        return <p className="p-8 text-center">Loading business profile...</p>;
    }

    if (!vendor) {
        return (
            <div className="p-8 text-center text-red-600">
                {message || "Business profile not found."}
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto">

            <h1 className="text-3xl font-bold text-blue-900">
                My Business Profile
            </h1>

            <p className="mt-2 text-gray-500">
                View your registered business information.
            </p>

            <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">

                <h2 className="mb-5 text-xl font-bold text-slate-800">
                    Personal Information
                </h2>

                <div className="grid gap-5 md:grid-cols-2">

                    <ProfileField label="Full Name" value={vendor.name} />
                    <ProfileField label="Email Address" value={vendor.emailid} />
                    <ProfileField label="Contact Number" value={vendor.contact} />

                </div>

                <hr className="my-7" />

                <h2 className="mb-5 text-xl font-bold text-slate-800">
                    Business Information
                </h2>

                <div className="grid gap-5 md:grid-cols-2">

                    <ProfileField label="Business Name" value={vendor.business} />
                    <ProfileField label="Business Area" value={vendor.area} />
                    <ProfileField label="City" value={vendor.city} />
                    <ProfileField label="Year Established" value={vendor.estd} />

                    <div className="md:col-span-2">
                        <ProfileField label="Business Address" value={vendor.address} />
                    </div>

                </div>

                <hr className="my-7" />

                <h2 className="mb-5 text-xl font-bold text-slate-800">
                    Services and Categories
                </h2>

                <div className="flex flex-wrap gap-2">
                    {vendor.selcate.map((item) => (
                        <span
                            key={item}
                            className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                        >
                            {item}
                        </span>
                    ))}
                </div>

                <hr className="my-7" />

                <h2 className="mb-5 text-xl font-bold text-slate-800">
                    Online Presence
                </h2>

                <div className="grid gap-5 md:grid-cols-2">
                    <ProfileField label="Website" value={vendor.website} />
                    <ProfileField label="Instagram" value={vendor.insta} />
                </div>

                <hr className="my-7" />

                <h2 className="mb-5 text-xl font-bold text-slate-800">
                    Business Documents
                </h2>

                <div className="grid gap-6 md:grid-cols-2">

                    {vendor.shoppicurl && (
                        <div>
                            <p className="mb-2 font-semibold text-slate-700">
                                Shop Photo
                            </p>
                            <img
                                src={vendor.shoppicurl}
                                alt="Shop"
                                className="h-48 w-full rounded-xl object-cover"
                            />
                        </div>
                    )}

                    {vendor.certpicurl && (
                        <div>
                            <p className="mb-2 font-semibold text-slate-700">
                                Business Certificate
                            </p>

                            <a
                                href={vendor.certpicurl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-600 underline"
                            >
                                View Certificate
                            </a>
                        </div>
                    )}

                </div>

            </div>
        </div>
    );
}

function ProfileField({
    label,
    value
}: {
    label: string;
    value?: string;
}) {
    return (
        <div>
            <p className="mb-1 text-sm font-semibold text-slate-500">
                {label}
            </p>

            <p className="break-words text-slate-800">
                {value || "Not provided"}
            </p>
        </div>
    );
}

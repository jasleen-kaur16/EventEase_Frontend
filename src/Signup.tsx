
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL=import.meta.env.VITE_API_URL;

interface SignupFormState {
    emailid: string;
    password: string;
    utype: string;
}

let initial_obj: SignupFormState = {
    emailid: "",
    password: "",
    utype: ""
};

function Signup() {                    //This function identifies which field the user changed and updates that 
                                     //particular property in the obj state without disturbing the other fields.
   const navigate = useNavigate();
    let [obj, setObj] = useState<SignupFormState>(initial_obj);

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        let { name, value } = event.target;

        setObj({
            ...obj,
            [name]: value
        });
    };

    function doSignup() {

    if (!obj.emailid || !obj.password || !obj.utype) {
        alert("Please fill all the fields.");
        return;
    }

    axios.post(`${API_URL}/user/signup`, obj)
    .then((res) => {

        if (res.data.status) {

            // Save JWT token
            localStorage.setItem("token", res.data.token);

            alert(res.data.msg);

            // Redirect according to user type
            if (res.data.user.utype === "Vendor") {
                navigate("/vendor-registration");
            }
            else if (res.data.user.utype === "Citizen") {
                navigate("/citizen");
            }

            setObj(initial_obj);

        }
        else {
            alert(res.data.msg);
        }

    })
    .catch((err) => {
        console.log(err);
        alert("Unable to Signup.");
    });
}

   

return (
    <>
        
        <div className="min-h-[calc(100vh-80px)] .bg-gradient-to-br from-indigo-100 via-blue-50 to-pink-100 p-4 md:p-6">

            <div className="max-w-[1550px] mx-auto min-h-[calc(100vh-128px)] grid lg:grid-cols-[1.12fr_0.88fr] gap-5">

            
{/* LEFT SIDE - CELEBRATION IMAGE */}

<div className="relative .min-h-[600px] lg:min-h-[calc(100vh-128px)] rounded-3xl overflow-hidden shadow-xl">

    <img
        src="/image.png"
        alt="People celebrating events"
        className="absolute inset-0 w-full h-full object-cover object-center"
    />

    {/* Text at top-left */}

    <div className="absolute top-10 left-7 right-6 md:top-5 md:left-8 md:right-40 z-10">

        <p className="text-sm md:text-base font-bold tracking-[4px] uppercase text-blue-800 mb-3">
            Welcome to EventEase
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold text-[#172554] leading-tight">
            Celebrate
        </h1>

        <h2 className="text-4xl md:text-6xl font-bold italic font-serif text-[#2563EB] mt-1">
            Every Moment.
        </h2>

    </div>

</div>



                {/* RIGHT SIDE - SIGNUP SECTION */}

                <div className="rounded-3xl .bg-gradient-to-br from-indigo-200 via-blue-100 to-pink-200 p-3 md:p-5 flex items-center justify-center shadow-lg">

                    {/* Inner white form card */}

                    <div className="w-full max-w-xl bg-white/95 backdrop-blur-sm rounded-2xl shadow-md px-7 py-10 md:px-10 lg:px-12">

                        <div className="text-center mb-10">

                            <p className="text-blue-600 font-semibold tracking-widest uppercase text-sm mb-3">
                                Join Our Community
                            </p>

                            <h2 className="text-4xl md:text-5xl font-extrabold text-[#172554]">
                                Create Account
                            </h2>

                            <p className="text-slate-500 mt-3">
                                Join EventEase and start planning!
                            </p>

                        </div>


                        {/* Email ID */}

                        <div className="mb-7">

                            <label className="block text-slate-700 font-semibold mb-3">
                                Email ID
                            </label>

                            <input
                                type="email"
                                name="emailid"
                                value={obj.emailid}
                                onChange={handleChange}
                                placeholder="Enter your email ID"
                                className="w-full border-2 border-slate-200 rounded-xl px-5 py-4 text-base outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                            />

                        </div>


                        {/* Password */}

                        <div className="mb-7">

                            <label className="block text-slate-700 font-semibold mb-3">
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                value={obj.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                className="w-full border-2 border-slate-200 rounded-xl px-5 py-4 text-base outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                            />

                        </div>


                        {/* User Type */}

                        <div className="mb-9">

                            <label className="block text-slate-700 font-semibold mb-3">
                                User Type
                            </label>

                            <select
                                name="utype"
                                value={obj.utype}
                                onChange={handleChange}
                                className="w-full border-2 border-slate-200 rounded-xl px-5 py-4 text-base bg-white outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                            >
                                <option value="">Select User Type</option>
                                <option value="Citizen">Citizen</option>
                                <option value="Vendor">Vendor</option>
                            </select>

                        </div>


                        {/* Signup Button */}

                        <button
                            type="button"
                            onClick={doSignup}
                            className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 hover:from-blue-700 hover:via-blue-800 hover:to-purple-700 text-white text-xl font-bold py-5 rounded-2xl shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1">
                            Signup Now →
                        </button>


                        {/* Login Link */}

                        <p className="text-center text-slate-600 mt-8">
                            Already have an account?

                            <a href="/login"
                                className="text-blue-600 font-bold ml-2 hover:underline">
                                Login
                            </a>
                        </p>

                    </div>

                </div>

            </div>

        </div>
    </>
);

}

export default Signup;

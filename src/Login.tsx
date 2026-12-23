
import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const API_URL=import.meta.env.VITE_API_URL;

interface LoginFormState {
    emailid: string;
    password: string;
}

let initial_obj: LoginFormState = {
    emailid: "",
    password: ""
};

function Login() {

    const [obj, setObj] = useState<LoginFormState>(initial_obj);

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        let { name, value } = event.target;

        setObj({
            ...obj,
            [name]: value
        });
    };

    const navigate = useNavigate();

    const doLogin = () => {

        if (!obj.emailid || !obj.password) {
            alert("Please fill all the fields.");
            return;
        }

        axios.post(`${API_URL}/user/login`, obj)
            .then((res) => {

                if (res.data.status) {

                    let token = res.data.token;
                    let user = res.data.user;

                    localStorage.setItem("token", token);
                    // localStorage.setItem("user", JSON.stringify(user));

                    alert(
                        res.data.msg +
                        "\nUser Type: " + user.utype +
                        "\nToken: " + token
                    );

                    setObj(initial_obj);
                    if (res.data.user.utype === "Citizen") {
                        navigate("/citizen-dashboard");
                    }
                    else if (res.data.user.utype === "Vendor") {
                        navigate("/vendor-dashboard");
                    }
                }
                else {
                    alert(res.data.msg);
                }

            })
            .catch((err) => {
                console.log(err);
                alert(err.response?.data?.msg || "Unable to Login.");
            });
    };

    return (
        <div className="min-h-[calc(100vh-80px)] .bg-gradient-to-br from-indigo-100 via-blue-50 to-pink-100 p-4 md:p-6">

            <div className=".max-w-[1500px] mx-auto min-h-[calc(100vh-128px)] grid lg:grid-cols-[1.15fr_0.95fr] gap-5">

                {/* LEFT SIDE - EVENTEASE CELEBRATION COLLAGE */}

                <div className="relative .min-h-[500px] .lg:min-h-[650px] rounded-3xl overflow-hidden shadow-xl">

                    <img
                        src="/loginPic.png"
                        alt="Different celebrations including weddings, birthdays and parties"
                        className="absolute inset-0 w-full h-full object-cover object-center"
                    />

                </div>


                {/* RIGHT SIDE - LOGIN FORM */}

                <div className="relative overflow-hidden bg-white rounded-3xl shadow-xl flex items-center justify-center p-5 md:p-10">

                    {/* Decorative pastel waves */}

                    <div className="absolute bottom-0 left-0 w-full h-32 overflow-hidden pointer-events-none">

                        <div className="absolute bottom-[-65px] left-[-5%] w-[75%] h-40 rounded-[50%] bg-gradient-to-r from-blue-200/70 to-indigo-200/70"></div>

                        <div className="absolute bottom-[-85px] right-[-10%] w-[80%] h-44 rounded-[50%] bg-gradient-to-r from-purple-200/70 to-pink-200/80"></div>

                    </div>


                    {/* Login Form Card */}

                    <div className="relative z-10 w-full max-w-lg">

                        {/* Heading */}

                        <div className="text-center mb-10">

                            <h1 className="text-4xl md:text-5xl font-serif font-bold text-blue-950">
                                Welcome Back!
                            </h1>

                            <p className="text-lg md:text-xl text-slate-600 mt-5">
                                Login to continue your EventEase journey.
                            </p>

                        </div>


                        {/* Decorative Divider */}

                        <div className="flex items-center gap-4 mb-9">

                            <div className="h-px bg-indigo-200 flex-1"></div>

                            <span className="text-blue-600 text-2xl">
                                ✦
                            </span>

                            <div className="h-px bg-indigo-200 flex-1"></div>

                        </div>


                        {/* Email */}

                        <div className="mb-7">

                            <input
                                type="email"
                                name="emailid"
                                value={obj.emailid}
                                onChange={handleChange}
                                placeholder="Enter your email address"
                                className="w-full border-2 border-indigo-200 rounded-2xl px-6 py-5 text-lg text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition duration-300"
                            />

                        </div>


                        {/* Password */}

                        <div className="mb-9">

                            <input
                                type="password"
                                name="password"
                                value={obj.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                className="w-full border-2 border-indigo-200 rounded-2xl px-6 py-5 text-lg text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition duration-300"
                            />

                        </div>


                        {/* Login Button */}

                        <button
                            type="button"
                            onClick={doLogin}
                            className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 hover:from-blue-700 hover:via-blue-800 hover:to-purple-700 text-white text-xl font-bold py-5 rounded-2xl shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1"
                        >
                            Login to EventEase
                            <span className="ml-4">→</span>
                        </button>


                        {/* Signup Link */}

                        <div className="flex items-center gap-4 mt-12">

                            <div className="h-px bg-indigo-200 flex-1"></div>

                            <p className="text-center text-slate-600 whitespace-nowrap">
                                New to EventEase?
                                {" "}
                                <Link
                                    to="/signup"
                                    className="text-blue-600 font-bold hover:text-purple-700 transition"
                                >
                                    Create an account
                                </Link>
                            </p>

                            <div className="h-px bg-indigo-200 flex-1"></div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;

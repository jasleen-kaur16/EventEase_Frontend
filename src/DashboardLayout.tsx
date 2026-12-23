
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

interface DashboardLayoutProps {
    children: React.ReactNode;
    userType: "Citizen" | "Vendor";
}

function DashboardLayout({ children, userType }: DashboardLayoutProps) {

    const [isOpen, setIsOpen] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();

    const citizenLinks = [
        { name: "Dashboard", path: "/citizen-dashboard", icon: "⌂" },
        { name: "Explore Vendors", path: "/search-services", icon: "⌕" },
        { name: "My Favourites", path: "/favs", icon: "♡" },
        { name: "My Profile", path: "/citizen-profile", icon: "♙" }
    ];

    const vendorLinks = [
        { name: "Dashboard", path: "/vendor-dashboard", icon: "⌂" },
        { name: "My Business Profile", path: "/vendor-profile", icon: "▣" }
    ];

    const links = userType === "Citizen" ? citizenLinks : vendorLinks;

    function doLogout() {
        localStorage.removeItem("token");
        navigate("/login");
    }

    return (
        <div className="flex min-h-screen bg-purple-50">

            {/* Sidebar */}
            <aside className={`${isOpen ? "w-64" : "w-20"}
                bg-white shadow-lg min-h-screen flex flex-col
                transition-all duration-300 border-r border-purple-100`}>

                {/* Logo */}
                <div className="flex items-center justify-between p-5 border-b border-purple-100">
                    {isOpen && (
                        <h1 className="text-2xl font-bold text-purple-800">
                            Event<span className="text-violet-600">Ease</span>
                        </h1>
                    )}

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-violet-700 text-2xl hover:bg-violet-100 rounded-lg px-2 transition"
                    >
                        ☰
                    </button>
                </div>

                {/* User type */}
                {isOpen && (
                    <div className="px-5 py-5 bg-purple-50">
                        <p className="text-sm text-gray-500">Welcome to</p>
                        <p className="font-semibold text-purple-800">
                            {userType} Dashboard
                        </p>
                    </div>
                )}

                {/* Navigation */}
                <nav className="flex-1 px-3 py-3 space-y-2">

                    {links.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            title={!isOpen ? item.name : ""}
                            className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-200
                            ${location.pathname === item.path
                                ? "bg-gradient-to-r from-violet-100 to-purple-100 text-purple-900 font-semibold shadow-sm"
                                : "text-gray-600 hover:bg-purple-50 hover:text-violet-700"
                            }`}
                        >
                            <span className="text-2xl w-7 text-center">
                                {item.icon}
                            </span>

                            {isOpen && (
                                <span>{item.name}</span>
                            )}
                        </Link>
                    ))}

                </nav>

                {/* Logout */}
                <div className="p-3 border-t border-purple-100">
                    <button
                        onClick={doLogout}
                        title={!isOpen ? "Logout" : ""}
                        className="flex items-center gap-4 p-3 w-full rounded-xl
                        text-red-500 hover:bg-red-50 transition"
                    >
                        <span className="text-2xl w-7 text-center">↪</span>

                        {isOpen && <span>Logout</span>}
                    </button>
                </div>

            </aside>

            {/* Main content */}
            <main className="flex-1 p-6 md:p-10 min-w-0">
                {children}
            </main>

        </div>
    );
}

export default DashboardLayout;

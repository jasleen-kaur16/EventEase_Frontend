
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Home from "./Home";
import VendorRegistration from "./vendor-registration";
import CitizenForm from "./citizen";
import SearchServices from "./SearchServices";
import Favs from "./Favs";
import Signup from "./Signup";
import Login from "./Login";
import CitizenDashboard from "./CitizenDashboard";
import VendorDashboard from "./VendorDashboard";
import CitizenProfile from "./CitizenProfile";
import DashboardLayout from "./DashboardLayout";
import VendorProfile from "./VendorProfile";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>

                {/* Normal Pages */}
                <Route path="/" element={<Home />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/login" element={<Login />} />

                {/* Citizen Layout */}
                <Route
                    element={
                        <DashboardLayout userType="Citizen">
                            <Outlet />
                        </DashboardLayout>
                    }
                >
                    <Route path="/citizen-dashboard" element={<CitizenDashboard />} />
                    <Route path="/search-services" element={<SearchServices />} />
                    <Route path="/favs" element={<Favs />} />
                    <Route path="/citizen-profile" element={<CitizenProfile />} />
                    <Route path="/citizen" element={<CitizenForm />} />
                </Route>

                {/* Vendor Layout */}
                <Route
                    element={
                        <DashboardLayout userType="Vendor">
                            <Outlet />
                        </DashboardLayout>
                    }
                >
                    <Route path="/vendor-dashboard" element={<VendorDashboard />} />
                    <Route path="/vendor-registration" element={<VendorRegistration />} />
                    <Route path="/vendor-profile" element={<VendorProfile />} />
                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;


function Navbar() {
    return (
        <>
<nav className="sticky top-0 z-50 w-full bg-white shadow-md px-6 md:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
                {/* Logo */}
                <a href="/" className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-purple-800 flex items-center justify-center text-white text-3xl shadow-md">
                        ★
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold text-purple-950">
                        Event<span className="text-violet-600">Ease</span>
                    </h1>
                </a>

                {/* Navigation Links */}
                <div className="flex flex-wrap items-center gap-4 md:gap-8">

                    <a
                        href="/"
                        className="text-violet-700 font-semibold hover:text-purple-950 transition duration-300"
                    >
                        Home
                    </a>

                    <a
                        href="/#about"
                        className="text-slate-700 font-medium hover:text-violet-700 transition duration-300"
                    >
                        About
                    </a>

                    <a
                        href="/#services"
                        className="text-slate-700 font-medium hover:text-violet-700 transition duration-300"
                    >
                        Services
                    </a>

                    <a
                        href="/#contact"
                        className="text-slate-700 font-medium hover:text-violet-700 transition duration-300"
                    >
                        Contact
                    </a>

                    {/* Login Button */}
                    <a
                        href="/login"
                        className="border-2 border-violet-600 text-violet-700 px-6 py-2.5 rounded-full font-semibold hover:bg-violet-50 transition duration-300"
                    >
                        Login
                    </a>

                    {/* Signup Button */}
                    <a
                        href="/signup"
                        className="bg-gradient-to-r from-violet-600 to-purple-800 text-white px-6 py-2.5 rounded-full font-semibold hover:from-violet-700 hover:to-purple-900 shadow-md hover:shadow-lg transition duration-300"
                    >
                        Signup
                    </a>

                </div>
            </nav>
        </>
    );
}

export default Navbar;

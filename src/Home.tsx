
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {

    // Hero carousel images and text
    const slides = [
        {
            image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=85",
            title: "Every Celebration Deserves to Be Extraordinary",
            description: "Discover the right event professionals to make your special moments unforgettable."
        },
        {
            image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1800&q=85",
            title: "Make Your Special Moments Memorable",
            description: "From beautiful decorations to perfect celebrations, bring your ideas to life with EventEase."
        },
        {
            image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1800&q=85",
            title: "Celebrate Life's Beautiful Moments",
            description: "Your celebration deserves the perfect people, creativity and attention to detail."
        },
        {
            image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1800&q=85",
            title: "Your Dream Event Starts Here",
            description: "Explore EventEase and discover possibilities for your next celebration."
        }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);

    // Automatically change carousel image
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [slides.length]);

    // Previous slide
    function prevSlide() {
        setCurrentSlide((prev) =>
            prev === 0 ? slides.length - 1 : prev - 1
        );
    }

    // Next slide
    function nextSlide() {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    }

    const services = [
        {
            name: "Decoration",
            icon: "🌸",
            description: "Beautiful decorations to transform your venue."
        },
        {
            name: "Photography",
            icon: "📸",
            description: "Capture your precious moments forever."
        },
        {
            name: "Catering",
            icon: "🍽️",
            description: "Delicious food and memorable dining experiences."
        },
        {
            name: "Florist",
            icon: "💐",
            description: "Fresh flowers and stunning floral arrangements."
        },
        {
            name: "Music & Entertainment",
            icon: "🎵",
            description: "Make every celebration lively and joyful."
        },
        {
            name: "Venues",
            icon: "🏛️",
            description: "Discover beautiful spaces for your celebrations."
        }
    ];

    const benefits = [
        {
            icon: "🏪",
            title: "Business Profiles",
            description: "Explore detailed profiles of event service providers."
        },
        {
            icon: "⭐",
            title: "Vendor Ratings",
            description: "View ratings to help you choose suitable vendors."
        },
        {
            icon: "♡",
            title: "Save Favourites",
            description: "Keep your preferred vendors saved in one place."
        },
        {
            icon: "🔍",
            title: "Easy Discovery",
            description: "Discover different event services through one platform."
        }
    ];

    return (
        <div className="w-full overflow-hidden bg-white">

            {/* HERO CAROUSEL */}
            <section className="relative h-[550px] md:h-[650px] overflow-hidden">

                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center transition-all duration-700"
                    style={{
                        backgroundImage: `url(${slides[currentSlide].image})`
                    }}
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-950/85 via-purple-900/55 to-transparent"></div>

                {/* Hero Content */}
                <div className="relative z-10 flex items-center h-full px-8 md:px-20">

                    <div className="max-w-2xl text-white">

                        <p className="text-purple-200 uppercase tracking-[4px] font-semibold mb-5">
                            Welcome to EventEase
                        </p>

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                            {slides[currentSlide].title}
                        </h1>

                        <p className="text-lg md:text-xl text-purple-100 leading-relaxed mb-9">
                            {slides[currentSlide].description}
                        </p>

                        <div className="flex flex-wrap gap-4">

                            <Link
                                to="/login"
                                className="bg-white text-purple-800 px-8 py-3.5 rounded-full font-bold shadow-lg hover:bg-purple-100 transition"
                            >
                                Explore EventEase →
                            </Link>

                            <Link
                                to="/signup"
                                className="border-2 border-white text-white px-8 py-3.5 rounded-full font-semibold hover:bg-white hover:text-purple-800 transition"
                            >
                                Join as Vendor
                            </Link>

                        </div>

                    </div>
                </div>

                {/* Previous Button */}
                <button
                    onClick={prevSlide}
                    className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20
                    bg-white/20 hover:bg-white/40 text-white w-11 h-11 rounded-full
                    text-2xl transition backdrop-blur-sm"
                >
                    ‹
                </button>

                {/* Next Button */}
                <button
                    onClick={nextSlide}
                    className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20
                    bg-white/20 hover:bg-white/40 text-white w-11 h-11 rounded-full
                    text-2xl transition backdrop-blur-sm"
                >
                    ›
                </button>

                {/* Carousel Indicators */}
                <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-3">

                    {slides.map((slide, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`h-2.5 rounded-full transition-all duration-300
                            ${currentSlide === index
                                ? "bg-white w-9"
                                : "bg-white/50 w-2.5 hover:bg-white"
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}

                </div>

            </section>


            {/* ABOUT EVENTEASE */}
            <section id="about" className="py-20 px-6 md:px-16 bg-purple-50">

                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                    <div>
                        <p className="text-violet-700 font-semibold uppercase tracking-widest mb-3">
                            About Us
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-purple-950 mb-6">
                            Making Event Planning Easier for Everyone
                        </h2>

                        <p className="text-gray-600 leading-8 mb-5">
                            EventEase is an event service discovery platform designed
                            to connect people with event service providers.
                        </p>

                        <p className="text-gray-600 leading-8 mb-7">
                            Whether you are planning a wedding, birthday or any
                            special occasion, EventEase helps you discover vendors,
                            explore their business profiles and find services
                            that match your needs.
                        </p>

                        <Link
                            to="/signup"
                            className="inline-block bg-violet-700 text-white px-7 py-3 rounded-full font-semibold hover:bg-purple-900 transition"
                        >
                            Get Started →
                        </Link>
                    </div>

                    <div className="h-[350px] rounded-3xl overflow-hidden shadow-xl">
                        <img
                            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=85"
                            alt="Beautiful event arrangement"
                            className="w-full h-full object-cover"
                        />
                    </div>

                </div>

            </section>


            {/* POPULAR SERVICES */}
            <section id="services" className="py-20 px-6 md:px-16">

                <div className="text-center max-w-2xl mx-auto mb-14">

                    <p className="text-violet-700 font-semibold uppercase tracking-widest mb-3">
                        What We Offer
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold text-purple-950 mb-4">
                        Services for Every Celebration
                    </h2>

                    <p className="text-gray-600 leading-7">
                        Discover the different types of event services available
                        through the EventEase platform.
                    </p>

                </div>

                <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

                    {services.map((service, index) => (

                        <div
                            key={index}
                            className="bg-white border border-purple-100 rounded-2xl p-8 text-center
                            shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
                        >

                            <div className="w-20 h-20 mx-auto rounded-full bg-purple-100
                            flex items-center justify-center text-4xl mb-5">
                                {service.icon}
                            </div>

                            <h3 className="text-xl font-bold text-purple-900 mb-3">
                                {service.name}
                            </h3>

                            <p className="text-gray-600 leading-7">
                                {service.description}
                            </p>

                        </div>

                    ))}

                </div>

            </section>


            {/* EVENT INSPIRATION GALLERY */}
            <section className="py-20 px-6 md:px-16 bg-purple-50">

                <div className="text-center max-w-2xl mx-auto mb-12">

                    <p className="text-violet-700 font-semibold uppercase tracking-widest mb-3">
                        Get Inspired
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold text-purple-950 mb-4">
                        Moments Worth Celebrating
                    </h2>

                    <p className="text-gray-600">
                        A little inspiration for the beautiful celebrations
                        waiting to happen.
                    </p>

                </div>

                <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">

                    <div className="h-64 md:h-80 rounded-2xl overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=85"
                            alt="Wedding celebration"
                            className="w-full h-full object-cover hover:scale-110 transition duration-500"
                        />
                    </div>

                    <div className="h-64 md:h-80 rounded-2xl overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=700&q=85"
                            alt="Beautiful celebration table"
                            className="w-full h-full object-cover hover:scale-110 transition duration-500"
                        />
                    </div>

                    <div className="h-64 md:h-80 rounded-2xl overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=700&q=85"
                            alt="Party decoration"
                            className="w-full h-full object-cover hover:scale-110 transition duration-500"
                        />
                    </div>

                    <div className="h-64 md:h-80 rounded-2xl overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=85"
                            alt="Event venue"
                            className="w-full h-full object-cover hover:scale-110 transition duration-500"
                        />
                    </div>

                </div>

            </section>


            {/* HOW IT WORKS */}
            <section className="py-20 px-6 md:px-16">

                <div className="text-center max-w-2xl mx-auto mb-14">

                    <p className="text-violet-700 font-semibold uppercase tracking-widest mb-3">
                        Simple and Convenient
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold text-purple-950">
                        How EventEase Works
                    </h2>

                </div>

                <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10">

                    <div className="text-center">
                        <div className="w-20 h-20 mx-auto rounded-full bg-purple-100
                        text-purple-800 flex items-center justify-center text-3xl font-bold mb-5">
                            01
                        </div>

                        <h3 className="text-xl font-bold text-purple-900 mb-3">
                            Create an Account
                        </h3>

                        <p className="text-gray-600 leading-7">
                            Sign up as a citizen or an event service provider
                            to get started.
                        </p>
                    </div>

                    <div className="text-center">
                        <div className="w-20 h-20 mx-auto rounded-full bg-purple-100
                        text-purple-800 flex items-center justify-center text-3xl font-bold mb-5">
                            02
                        </div>

                        <h3 className="text-xl font-bold text-purple-900 mb-3">
                            Explore or Register
                        </h3>

                        <p className="text-gray-600 leading-7">
                            Citizens can explore vendors, while vendors can
                            register their business profiles.
                        </p>
                    </div>

                    <div className="text-center">
                        <div className="w-20 h-20 mx-auto rounded-full bg-purple-100
                        text-purple-800 flex items-center justify-center text-3xl font-bold mb-5">
                            03
                        </div>

                        <h3 className="text-xl font-bold text-purple-900 mb-3">
                            Connect with Ease
                        </h3>

                        <p className="text-gray-600 leading-7">
                            Discover business details, view ratings and save
                            your favourite vendors.
                        </p>
                    </div>

                </div>

            </section>


            {/* WHY CHOOSE EVENTEASE */}
            <section className="py-20 px-6 md:px-16 bg-purple-50">

                <div className="text-center max-w-2xl mx-auto mb-14">

                    <p className="text-violet-700 font-semibold uppercase tracking-widest mb-3">
                        The EventEase Advantage
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold text-purple-950 mb-4">
                        Why Choose EventEase?
                    </h2>

                    <p className="text-gray-600">
                        Everything you need to discover and explore event
                        service providers in one convenient platform.
                    </p>

                </div>

                <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

                    {benefits.map((item, index) => (

                        <div
                            key={index}
                            className="bg-white p-7 rounded-2xl text-center shadow-sm
                            hover:shadow-lg transition duration-300"
                        >

                            <div className="text-4xl mb-5">
                                {item.icon}
                            </div>

                            <h3 className="font-bold text-purple-900 text-lg mb-3">
                                {item.title}
                            </h3>

                            <p className="text-gray-600 text-sm leading-6">
                                {item.description}
                            </p>

                        </div>

                    ))}

                </div>

            </section>


            {/* BECOME A VENDOR */}
            <section className="py-20 px-6 md:px-16">

                <div className="max-w-6xl mx-auto rounded-3xl overflow-hidden
                bg-gradient-to-r from-violet-800 to-purple-950
                flex flex-col md:flex-row items-center">

                    <div className="p-9 md:p-14 md:w-3/5 text-white">

                        <p className="text-purple-200 uppercase tracking-widest font-semibold mb-4">
                            For Event Professionals
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Grow Your Business with EventEase
                        </h2>

                        <p className="text-purple-100 leading-8 mb-8">
                            Are you a decorator, photographer, caterer or
                            event service provider? Join EventEase and showcase
                            your business to people looking for event services.
                        </p>

                        <Link
                            to="/signup"
                            className="inline-block bg-white text-purple-900
                            px-8 py-3.5 rounded-full font-bold
                            hover:bg-purple-100 transition"
                        >
                            Register as a Vendor →
                        </Link>

                    </div>

                    <div className="md:w-2/5 h-72 md:h-[400px] w-full">
                        <img
                            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85"
                            alt="Event professionals and celebration"
                            className="w-full h-full object-cover"
                        />
                    </div>

                </div>

            </section>


            {/* FOOTER */}
            <footer id="contact" className="bg-purple-950 text-white pt-14 pb-7 px-6 md:px-16">

                <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-10 pb-10">

                    <div>
                        <h2 className="text-3xl font-bold mb-4">
                            Event<span className="text-purple-300">Ease</span>
                        </h2>

                        <p className="text-purple-200 leading-7">
                            Making event service discovery easier.
                            Discover the right professionals for
                            your special celebrations.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-5">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-3 text-purple-200">
                            <a href="#about" className="hover:text-white transition">About Us</a>
                            <a href="#services" className="hover:text-white transition">Our Services</a>
                            <Link to="/login" className="hover:text-white transition">Login</Link>
                            <Link to="/signup" className="hover:text-white transition">Sign Up</Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-5">
                            Get Started
                        </h3>

                        <p className="text-purple-200 leading-7 mb-5">
                            Be a part of EventEase and make
                            every celebration special.
                        </p>

                        <Link
                            to="/signup"
                            className="inline-block bg-purple-500 hover:bg-purple-400
                            text-white px-6 py-3 rounded-full font-semibold transition"
                        >
                            Join EventEase
                        </Link>
                    </div>

                </div>

                <div className="border-t border-purple-800 pt-6 text-center">
                    <p className="text-sm text-purple-300">
                        Designed & Developed by Jasleen Kaur
                        </p>
                        <p className="text-sm text-purple-300">
                        © 2026 EventEase. All Rights Reserved.
                    </p>
                </div>

            </footer>

        </div>
    );
}

export default Home;

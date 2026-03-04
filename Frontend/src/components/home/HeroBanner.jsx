import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { staggerContainer, fadeUp, scaleIn, fadeIn } from "../../utils/animations";
import bannerImg from "../../assets/images/banners/bgBanner.jpg";

const HeroBanner = ({ onSearch }) => {
    const [activeTab, setActiveTab] = useState("packages"); // packages, flights, hotels
    const [query, setQuery] = useState("");
    const [location, setLocation] = useState("");
    const [date, setDate] = useState("");
    const [toDate, setToDate] = useState("");
    const navigate = useNavigate();
    const shouldReduceMotion = useReducedMotion();

    const handleSearchClick = () => {
        if (activeTab === "packages") {
            onSearch(query, date);
            setTimeout(() => {
                const section = document.querySelector("#search-results");
                if (section) section.scrollIntoView({ behavior: "smooth" });
            }, 100);
        } else if (activeTab === "flights") {
            navigate(`/flights?from=${query}&to=${location}&date=${date}`);
        } else if (activeTab === "hotels") {
            navigate(`/hotels?location=${query}&checkin=${date}&checkout=${toDate}`);
        }
    };

    return (
        <section className="relative flex h-[90vh] w-full items-center justify-center overflow-hidden text-center text-white md:h-[80vh]">
            {/* Cinematic Background */}
            <motion.div
                className="absolute inset-0 z-0"
                initial={{ scale: 1 }}
                animate={shouldReduceMotion ? { scale: 1 } : { scale: 1.05 }}
                transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
            >
                <img
                    src={bannerImg}
                    alt="Travel Background"
                    className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900/70" />
            </motion.div>

            <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                transition={{ staggerChildren: 0.12, delayChildren: 0.1 }}   
                className="relative z-10 w-full max-w-[1000px] px-5"
            >
                <motion.div variants={fadeUp} className="mb-6">
                    <h1 className="mb-4 font-serif text-5xl font-bold leading-tight drop-shadow-2xl md:text-6xl lg:text-7xl">
                        <motion.span
                            variants={fadeUp}
                            className="mb-3 block text-xl font-medium uppercase tracking-[0.2em] text-blue-200 backdrop-blur-sm md:text-2xl"
                        >
                            {activeTab === "flights"
                                ? "Fly to Your"
                                : activeTab === "hotels"
                                ? "Stay at Your"
                                : "Discover Your"}
                        </motion.span>
                        <motion.span variants={fadeUp} className="text-white">
                            Next Great Adventure
                        </motion.span>
                    </h1>
                </motion.div>

                {/* TABS */}
                <motion.div
                    variants={fadeUp}
                    className="mx-auto mb-6 flex w-fit flex-wrap justify-center gap-2 rounded-2xl bg-white/10 p-1 backdrop-blur-md md:rounded-full"
                >
                    {[
                        { id: "packages", icon: "fa-solid fa-earth-americas", label: "Packages" },
                        { id: "flights", icon: "fa-solid fa-plane-departure", label: "Flights" },
                        { id: "hotels", icon: "fa-solid fa-hotel", label: "Hotels" },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition-all ${
                                activeTab === tab.id
                                    ? "bg-white text-blue-600 shadow-md"
                                    : "text-white hover:bg-white/10"
                            }`}
                        >
                            <i className={tab.icon}></i> {tab.label}
                        </button>
                    ))}
                </motion.div>

                <motion.div
                    variants={scaleIn}
                    className="mx-auto mb-10 flex max-w-[900px] flex-col gap-1 rounded-2xl bg-white p-2 shadow-2xl md:flex-row md:items-center md:rounded-full"
                >
                    {/* PACKAGES */}
                    {activeTab === "packages" && (
                        <>
                            <div className="flex flex-1 items-center border-b border-gray-100 px-5 py-3 md:border-b-0 md:border-r">
                                <i className="fa-solid fa-location-dot mr-3 text-slate-400"></i>
                                <div className="flex w-full flex-col text-left">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        Destination
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Where to? (e.g. Goa)"
                                        className="w-full bg-transparent text-sm font-medium text-slate-900 placeholder-slate-400 outline-none"
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-1 items-center border-b border-gray-100 px-5 py-3 md:border-b-0 md:border-r">
                                <i className="fa-regular fa-calendar mr-3 text-slate-400"></i>
                                <div className="flex w-full flex-col text-left">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        Date
                                    </span>
                                    <input
                                        type="date"
                                        className="w-full bg-transparent text-sm font-medium text-slate-900 outline-none"
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    {/* FLIGHTS */}
                    {activeTab === "flights" && (
                        <>
                            <div className="flex flex-1 items-center border-b border-gray-100 px-5 py-3 md:border-b-0 md:border-r">
                                <i className="fa-solid fa-plane-departure mr-3 text-slate-400"></i>
                                <div className="flex w-full flex-col text-left">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        From
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Origin (e.g. Delhi)"
                                        className="w-full bg-transparent text-sm font-medium text-slate-900 outline-none"
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-1 items-center border-b border-gray-100 px-5 py-3 md:border-b-0 md:border-r">
                                <i className="fa-solid fa-plane-arrival mr-3 text-slate-400"></i>
                                <div className="flex w-full flex-col text-left">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        To
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Destination"
                                        className="w-full bg-transparent text-sm font-medium text-slate-900 outline-none"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-1 items-center border-b border-gray-100 px-5 py-3 md:border-b-0 md:border-r">
                                <i className="fa-regular fa-calendar mr-3 text-slate-400"></i>
                                <input
                                    type="date"
                                    className="w-full bg-transparent text-sm font-medium text-slate-900 outline-none"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                />
                            </div>
                        </>
                    )}

                    {/* HOTELS */}
                    {activeTab === "hotels" && (
                        <>
                            <div className="flex flex-1 items-center border-b border-gray-100 px-5 py-3 md:border-b-0 md:border-r">
                                <i className="fa-solid fa-hotel mr-3 text-slate-400"></i>
                                <input
                                    type="text"
                                    placeholder="City or Hotel"
                                    className="w-full bg-transparent text-sm font-medium text-slate-900 outline-none"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                />
                            </div>
                            <div className="flex flex-1 items-center border-b border-gray-100 px-5 py-3 md:border-b-0 md:border-r">
                                <input
                                    type="date"
                                    className="w-full bg-transparent text-sm font-medium text-slate-900 outline-none"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                />
                            </div>
                            <div className="flex flex-1 items-center border-b border-gray-100 px-5 py-3 md:border-b-0 md:border-r">
                                <input
                                    type="date"
                                    className="w-full bg-transparent text-sm font-medium text-slate-900 outline-none"
                                    value={toDate}
                                    onChange={(e) => setToDate(e.target.value)}
                                />
                            </div>
                        </>
                    )}

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="m-1 rounded-xl bg-blue-600 px-8 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-blue-700 md:rounded-full"
                        onClick={handleSearchClick}
                    >
                        Search
                    </motion.button>
                </motion.div>

                <motion.div
                    variants={fadeIn}
                    className="flex flex-wrap justify-center gap-6 text-sm font-semibold text-white/90"
                >
                    <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md">
                        <i className="fa-solid fa-check text-blue-400"></i> Best Price Guarantee
                    </span>
                    <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md">
                        <i className="fa-solid fa-headset text-blue-400"></i> 24/7 Concierge
                    </span>
                    <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md">
                        <i className="fa-solid fa-star text-blue-400"></i> 4.9/5 Ratings
                    </span>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default HeroBanner;
import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { getFlights } from "../../services/api";
import PageTransition from "../../components/common/PageTransition";
import { motion } from "framer-motion";

const FlightSearch = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [flights, setFlights] = useState([]);
    const [loading, setLoading] = useState(true);

    const from = searchParams.get("from") || "";
    const to = searchParams.get("to") || "";
    const date = searchParams.get("date") || "";

    useEffect(() => {
        const fetchFlights = async () => {
            setLoading(true);
            try {
                // Construct query string manually if needed or update getFlights to accept object
                const query = `?from=${from}&to=${to}&date=${date}`;
                const data = await getFlights(query);
                setFlights(data);
            } catch (error) {
                console.error("Failed to fetch flights", error);
            } finally {
                setLoading(false);
            }
        };
        fetchFlights();
    }, [from, to, date]);

    const handleBook = (flightId) => {
        navigate(`/flights/booking?flightId=${flightId}`);
    };

    return (
        <PageTransition className="min-h-screen bg-slate-50 pt-24 pb-12 px-5">
            <div className="max-w-6xl mx-auto">
                {/* Search Header */}
                <div className="bg-white p-6 rounded-xl shadow-sm mb-8 flex flex-wrap items-center justify-between gap-4 border border-slate-100">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Flights from {from || "Anywhere"} to {to || "Anywhere"}</h1>
                        <p className="text-slate-500">{date ? new Date(date).toDateString() : "Flexible Dates"} • {flights.length} flights found</p>
                    </div>
                    <button onClick={() => navigate('/')} className="text-blue-600 font-semibold hover:underline">Change Search</button>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filters Sidebar */}
                    <div className="w-full lg:w-1/4 h-fit">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                            <h3 className="font-bold text-lg mb-4">Filters</h3>
                            <div className="mb-6">
                                <h4 className="text-sm font-semibold mb-2 text-slate-700">Stops</h4>
                                <label className="flex items-center gap-2 mb-2 cursor-pointer">
                                    <input type="checkbox" className="accent-blue-600 w-4 h-4" /> Non-stop
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="accent-blue-600 w-4 h-4" /> 1 Stop
                                </label>
                            </div>
                            <div className="mb-6">
                                <h4 className="text-sm font-semibold mb-2 text-slate-700">Airlines</h4>
                                {['Indigo', 'Air India', 'Emirates', 'Vistara'].map(a => (
                                    <label key={a} className="flex items-center gap-2 mb-2 cursor-pointer">
                                        <input type="checkbox" className="accent-blue-600 w-4 h-4" /> {a}
                                    </label>
                                ))}
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold mb-2 text-slate-700">Price Range</h4>
                                <input type="range" className="w-full accent-blue-600" min="2000" max="50000" />
                                <div className="flex justify-between text-xs text-slate-500 mt-1">
                                    <span>₹2k</span>
                                    <span>₹50k+</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Results List */}
                    <div className="w-full lg:w-3/4">
                        {loading ? (
                            <div className="text-center py-20 bg-white rounded-xl shadow-sm">
                                <i className="fa-solid fa-plane-up animate-bounce text-4xl text-blue-500 mb-4"></i>
                                <p className="text-slate-500">Finding best flights for you...</p>
                            </div>
                        ) : flights.length > 0 ? (
                            <div className="flex flex-col gap-4">
                                {flights.map((flight) => (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        key={flight._id}
                                        className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row items-center justify-between gap-6"
                                    >
                                        <div className="flex items-center gap-4 w-full md:w-auto">
                                            <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center p-2 border border-slate-100">
                                                {flight.logo ? <img src={flight.logo} alt={flight.airline} className="w-full h-full object-contain" /> : <i className="fa-solid fa-plane text-slate-400 text-2xl"></i>}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg text-slate-900">{flight.airline}</h3>
                                                <p className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full w-fit">{flight.flightNumber}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-6 text-center w-full md:w-auto justify-center">
                                            <div>
                                                <div className="text-xl font-bold text-slate-800">{new Date(flight.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                                <div className="text-xs text-slate-500">{flight.from}</div>
                                            </div>
                                            <div className="flex flex-col items-center">
                                                <div className="text-xs text-slate-400 mb-1">{flight.duration}</div>
                                                <div className="w-20 h-[1px] bg-slate-300 relative">
                                                    <div className="absolute -top-[5px] right-0 w-2 h-2 rounded-full bg-slate-300"></div>
                                                    <div className="absolute -top-[5px] left-0 w-2 h-2 rounded-full bg-slate-300"></div>
                                                </div>
                                                <div className="text-xs text-slate-500 mt-1">{flight.stops === 0 ? 'Non-stop' : `${flight.stops} Stop(s)`}</div>
                                            </div>
                                            <div>
                                                <div className="text-xl font-bold text-slate-800">{new Date(flight.arrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                                <div className="text-xs text-slate-500">{flight.to}</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between w-full md:w-auto md:flex-col gap-2 text-right">
                                            <div>
                                                <div className="text-2xl font-bold text-blue-600">₹{flight.price.toLocaleString()}</div>
                                                <div className="text-xs text-slate-500">per traveler</div>
                                            </div>
                                            <button
                                                onClick={() => handleBook(flight._id)}
                                                className="bg-slate-900 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-600 transition-colors"
                                            >
                                                Book Now
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-white rounded-xl shadow-sm">
                                <i className="fa-solid fa-suitcase-rolling text-4xl text-slate-300 mb-4"></i>
                                <h3 className="text-xl font-bold text-slate-700">No flights found</h3>
                                <p className="text-slate-500">Try changing your dates or filters.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default FlightSearch;

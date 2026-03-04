import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { getHotels } from "../../services/api";
import PageTransition from "../../components/common/PageTransition";
import { motion } from "framer-motion";

const HotelSearch = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);

    const location = searchParams.get("location") || "";

    useEffect(() => {
        const fetchHotels = async () => {
            setLoading(true);
            try {
                const query = `?location=${location}`;
                const data = await getHotels(query);
                setHotels(data);
            } catch (error) {
                console.error("Failed to fetch hotels", error);
            } finally {
                setLoading(false);
            }
        };
        fetchHotels();
    }, [location]);

    return (
        <PageTransition className="min-h-screen bg-slate-50 pt-24 pb-12 px-5">
            <div className="max-w-6xl mx-auto">
                <div className="bg-white p-6 rounded-xl shadow-sm mb-8 flex flex-wrap items-center justify-between gap-4 border border-slate-100">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Hotels in {location || "Popular Destinations"}</h1>
                        <p className="text-slate-500">{hotels.length} properties found</p>
                    </div>
                    <button onClick={() => navigate('/')} className="text-blue-600 font-semibold hover:underline">Change Search</button>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filters */}
                    <div className="w-full lg:w-1/4 h-fit">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                            <h3 className="font-bold text-lg mb-4">Filters</h3>
                            <div className="mb-6">
                                <h4 className="text-sm font-semibold mb-2 text-slate-700">Star Rating</h4>
                                {[5, 4, 3].map(r => (
                                    <label key={r} className="flex items-center gap-2 mb-2 cursor-pointer">
                                        <input type="checkbox" className="accent-blue-600 w-4 h-4" /> {r} Stars
                                    </label>
                                ))}
                            </div>
                            <div className="mb-6">
                                <h4 className="text-sm font-semibold mb-2 text-slate-700">Amenities</h4>
                                {['WiFi', 'Pool', 'Spa', 'Parking'].map(a => (
                                    <label key={a} className="flex items-center gap-2 mb-2 cursor-pointer">
                                        <input type="checkbox" className="accent-blue-600 w-4 h-4" /> {a}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Results */}
                    <div className="w-full lg:w-3/4">
                        {loading ? (
                            <div className="text-center py-20 bg-white rounded-xl shadow-sm">
                                <i className="fa-solid fa-hotel animate-bounce text-4xl text-blue-500 mb-4"></i>
                                <p className="text-slate-500">Finding best stays...</p>
                            </div>
                        ) : hotels.length > 0 ? (
                            <div className="grid grid-cols-1 gap-6">
                                {hotels.map((hotel) => (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        key={hotel._id}
                                        className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-6 cursor-pointer group"
                                        onClick={() => navigate(`/hotels/${hotel._id}`)}
                                    >
                                        <div className="w-full md:w-64 h-48 rounded-lg overflow-hidden bg-slate-100">
                                            <img src={hotel.images[0]} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <h3 className="text-xl font-bold text-slate-900 mb-1">{hotel.name}</h3>
                                                    <span className="bg-yellow-100 text-yellow-700 font-bold px-2 py-1 rounded text-xs gap-1 flex items-center">
                                                        {hotel.rating} <i className="fa-solid fa-star text-[10px]"></i>
                                                    </span>
                                                </div>
                                                <p className="text-sm text-slate-500 mb-2"><i className="fa-solid fa-location-dot mr-1"></i> {hotel.location}</p>
                                                <div className="flex flex-wrap gap-2 mb-3">
                                                    {hotel.amenities.slice(0, 4).map((am, i) => (
                                                        <span key={i} className="text-xs bg-slate-50 text-slate-600 px-2 py-1 rounded border border-slate-100">{am}</span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="flex justify-between items-end border-t border-slate-50 pt-3">
                                                <div>
                                                    <p className="text-xs text-slate-400 line-through">₹{(hotel.pricePerNight * 1.2).toFixed(0)}</p>
                                                    <p className="text-2xl font-bold text-blue-600">₹{hotel.pricePerNight.toLocaleString()}</p>
                                                    <p className="text-xs text-slate-500">per night</p>
                                                </div>
                                                <button className="bg-slate-900 text-white px-6 py-2.5 rounded-lg font-semibold text-sm group-hover:bg-blue-600 transition-colors">
                                                    View Details
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-white rounded-xl shadow-sm">
                                <h3 className="text-xl font-bold text-slate-700">No hotels found</h3>
                                <p className="text-slate-500">Try searching for "Mumbai", "Paris" or "Goa".</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default HotelSearch;

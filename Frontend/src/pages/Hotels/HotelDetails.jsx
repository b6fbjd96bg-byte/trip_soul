import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getHotel } from "../../services/api";
import PageTransition from "../../components/common/PageTransition";

const HotelDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [hotel, setHotel] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHotel = async () => {
            try {
                const data = await getHotel(id);
                setHotel(data);
            } catch (err) {
                console.error("Error fetching hotel:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchHotel();
    }, [id]);

    const handleRoomBook = (room) => {
        navigate(`/hotels/booking?hotelId=${hotel._id}&roomId=${room._id}&roomType=${room.type}&price=${room.price}`);
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!hotel) return <div className="min-h-screen flex items-center justify-center">Hotel not found</div>;

    return (
        <PageTransition className="min-h-screen bg-white">
            {/* Hero Gallery */}
            <div className="relative h-[60vh] w-full overflow-hidden">
                <img src={hotel.images[0]} className="w-full h-full object-cover" alt="Hotel Hero" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 text-white max-w-4xl">
                    <h1 className="text-4xl md:text-5xl font-bold mb-2">{hotel.name}</h1>
                    <p className="flex items-center gap-2 text-lg opacity-90"><i className="fa-solid fa-location-dot"></i> {hotel.address}</p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-5 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2">
                        <section className="mb-10">
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">About the Property</h2>
                            <p className="text-slate-600 leading-relaxed text-lg">{hotel.description}</p>
                        </section>

                        <section className="mb-10">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6">Amenities</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {hotel.amenities.map((am, i) => (
                                    <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100 text-slate-700">
                                        <i className="fa-solid fa-check text-green-500"></i> {am}
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 mb-6">Available Rooms</h2>
                            <div className="flex flex-col gap-4">
                                {hotel.rooms.map((room) => (
                                    <div key={room._id} className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 hover:border-blue-400 transition-colors shadow-sm">
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900 mb-1">{room.type}</h3>
                                            <p className="text-sm text-green-600 font-semibold"><i className="fa-solid fa-utensils"></i> Breakfast Included</p>
                                            <p className="text-sm text-slate-500 mt-1">Free Cancellation before 24hrs</p>
                                        </div>
                                        <div className="text-right flex items-center gap-6">
                                            <div>
                                                <p className="text-2xl font-bold text-slate-900">₹{room.price.toLocaleString()}</p>
                                                <p className="text-xs text-slate-500">per night + taxes</p>
                                            </div>
                                            <button
                                                onClick={() => handleRoomBook(room)}
                                                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition"
                                            >
                                                Select Room
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 sticky top-24">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <p className="text-xs text-slate-500">Starting from</p>
                                    <span className="text-3xl font-bold text-slate-900">₹{hotel.pricePerNight.toLocaleString()}</span>
                                    <span className="text-xs text-slate-500"> / night</span>
                                </div>
                                <div className="bg-green-600 text-white px-3 py-1 rounded text-sm font-bold">
                                    {hotel.rating}/5
                                </div>
                            </div>
                            <hr className="mb-6 border-slate-100" />
                            <div className="space-y-4 text-sm text-slate-600 mb-6">
                                <p><i className="fa-solid fa-map text-blue-500 mr-2"></i> Excellent Location</p>
                                <p><i className="fa-solid fa-shield-halved text-blue-500 mr-2"></i> Safe & Sanitized</p>
                                <p><i className="fa-solid fa-concierge-bell text-blue-500 mr-2"></i> 24/7 Front Desk</p>
                            </div>
                            <button onClick={() => document.querySelector('.package-section')?.scrollIntoView({ behavior: 'smooth' })} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition">
                                Check Availability
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default HotelDetails;

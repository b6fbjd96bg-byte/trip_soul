import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { getFlight, createBooking } from "../../services/api";
import PageTransition from "../../components/common/PageTransition";

const FlightBooking = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const flightId = searchParams.get("flightId");

    const [flight, setFlight] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingData, setBookingData] = useState({
        name: "",
        email: "",
        phone: "",
        passengers: 1
    });

    useEffect(() => {
        if (!flightId) return;
        const fetchFlight = async () => {
            try {
                const data = await getFlight(flightId);
                setFlight(data);
            } catch (err) {
                console.error("Error fetching flight:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchFlight();
    }, [flightId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!bookingData.name || !bookingData.email) return;

        try {
            await createBooking({
                tripTitle: `Flight: ${flight.airline} (${flight.from} - ${flight.to})`,
                name: bookingData.name,
                email: bookingData.email,
                phone: bookingData.phone,
                travelDate: flight.departureTime,
                travelers: Number(bookingData.passengers),
                totalPrice: flight.price * Number(bookingData.passengers),
                type: "flight"
            });
            // Redirect to home with success state
            navigate('/', { state: { bookingSuccess: true, tripTitle: `Flight to ${flight.to}` } });
        } catch (error) {
            console.error("Booking Error:", error);
            alert("Booking failed. Please try again.");
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!flight) return <div className="min-h-screen flex items-center justify-center">Flight not found</div>;

    return (
        <PageTransition className="min-h-screen bg-slate-50 pt-24 pb-20 px-4">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-serif font-bold text-slate-900 mb-8">Confirm Your Booking</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Booking Form */}
                    <div className="md:col-span-2">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-sm">1</span>
                                Traveler Details
                            </h2>
                            <form id="booking-form" onSubmit={handleSubmit} className="flex flex-col gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full h-12 px-4 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                                        placeholder="As on ID proof"
                                        value={bookingData.name}
                                        onChange={e => setBookingData({ ...bookingData, name: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
                                        <input
                                            type="email"
                                            required
                                            className="w-full h-12 px-4 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                                            placeholder="Ticket will be sent here"
                                            value={bookingData.email}
                                            onChange={e => setBookingData({ ...bookingData, email: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone Number</label>
                                        <input
                                            type="tel"
                                            required
                                            className="w-full h-12 px-4 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                                            placeholder="For updates"
                                            value={bookingData.phone}
                                            onChange={e => setBookingData({ ...bookingData, phone: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Passengers</label>
                                    <select
                                        className="w-full h-12 px-4 rounded-lg border border-slate-200 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                                        value={bookingData.passengers}
                                        onChange={e => setBookingData({ ...bookingData, passengers: e.target.value })}
                                    >
                                        {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} Traveler{n > 1 ? 's' : ''}</option>)}
                                    </select>
                                </div>

                                <div className="mt-4 pt-6 border-t border-slate-100">
                                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-sm">2</span>
                                        Payment Method
                                    </h2>
                                    <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-600">
                                        <p className="font-semibold mb-1">Demo Mode</p>
                                        <p>No actual payment is processed. Clicking "Confirm Booking" will create a mock booking.</p>
                                    </div>
                                </div>

                                <button type="submit" className="mt-4 bg-blue-600 text-white font-bold h-14 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
                                    Confirm Booking · ₹{(flight.price * bookingData.passengers).toLocaleString()}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Flight Summary */}
                    <div className="h-fit">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-24">
                            <h3 className="font-bold text-slate-900 mb-4 pb-4 border-b border-slate-100">Booking Summary</h3>
                            <div className="flex items-start gap-4 mb-6">
                                <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                                    {flight.logo ? <img src={flight.logo} className="w-8" alt="logo" /> : <i className="fa-solid fa-plane text-slate-400"></i>}
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">{flight.airline}</h4>
                                    <p className="text-xs text-slate-500">{flight.flightNumber} • {flight.class}</p>
                                </div>
                            </div>

                            <div className="relative pl-6 pb-6 border-l-2 border-dashed border-slate-200 ml-3">
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-sm"></div>
                                <p className="text-sm font-bold text-slate-900">{new Date(flight.departureTime).toLocaleString()}</p>
                                <p className="text-sm text-slate-600">{flight.from}</p>
                            </div>
                            <div className="relative pl-6 ml-3">
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-4 border-white shadow-sm"></div>
                                <p className="text-sm font-bold text-slate-900">{new Date(flight.arrivalTime).toLocaleString()}</p>
                                <p className="text-sm text-slate-600">{flight.to}</p>
                            </div>

                            <div className="mt-6 pt-4 border-t border-slate-100 space-y-2 text-sm">
                                <div className="flex justify-between text-slate-600">
                                    <span>Base Fare (x{bookingData.passengers})</span>
                                    <span>₹{(flight.price * bookingData.passengers).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-slate-600">
                                    <span>Taxes & Fees</span>
                                    <span>₹0</span>
                                </div>
                                <div className="flex justify-between font-bold text-lg text-slate-900 pt-2">
                                    <span>Total</span>
                                    <span>₹{(flight.price * bookingData.passengers).toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default FlightBooking;

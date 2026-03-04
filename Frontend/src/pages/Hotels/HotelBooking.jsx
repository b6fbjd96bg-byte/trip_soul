import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { getHotel, createBooking } from "../../services/api";
import PageTransition from "../../components/common/PageTransition";

const HotelBooking = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const hotelId = searchParams.get("hotelId");
    const roomType = searchParams.get("roomType");
    const pricePerNight = Number(searchParams.get("price"));

    const [hotel, setHotel] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingData, setBookingData] = useState({
        name: "",
        email: "",
        phone: "",
        checkin: searchParams.get("checkin") || "",
        guests: 2
    });

    useEffect(() => {
        if (!hotelId) return;
        const fetchHotel = async () => {
            try {
                const data = await getHotel(hotelId);
                setHotel(data);
            } catch (err) {
                console.error("Error fetching hotel:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchHotel();
    }, [hotelId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createBooking({
                tripTitle: `Hotel: ${hotel.name} (${roomType})`,
                name: bookingData.name,
                email: bookingData.email,
                phone: bookingData.phone,
                travelDate: bookingData.checkin || new Date(),
                travelers: Number(bookingData.guests),
                totalPrice: pricePerNight * (bookingData.guests > 2 ? 1.5 : 1), // Simple calculation logic
                type: "hotel"
            });
            navigate('/', { state: { bookingSuccess: true, tripTitle: `Stay at ${hotel.name}` } });
        } catch (error) {
            console.error("Booking Error:", error);
            alert("Booking failed.");
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

    return (
        <PageTransition className="min-h-screen bg-slate-50 pt-24 pb-20 px-4">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-serif font-bold text-slate-900 mb-8">Secure Your Stay</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <h2 className="text-xl font-bold mb-6">Guest Details</h2>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
                                <input type="text" required className="w-full h-12 px-4 rounded-lg border border-slate-200 outline-none focus:border-blue-500"
                                    value={bookingData.name} onChange={e => setBookingData({ ...bookingData, name: e.target.value })} />
                            </div>
                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
                                    <input type="email" required className="w-full h-12 px-4 rounded-lg border border-slate-200 outline-none focus:border-blue-500"
                                        value={bookingData.email} onChange={e => setBookingData({ ...bookingData, email: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone</label>
                                    <input type="tel" required className="w-full h-12 px-4 rounded-lg border border-slate-200 outline-none focus:border-blue-500"
                                        value={bookingData.phone} onChange={e => setBookingData({ ...bookingData, phone: e.target.value })} />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Check-in Date</label>
                                <input type="date" required className="w-full h-12 px-4 rounded-lg border border-slate-200 outline-none focus:border-blue-500"
                                    value={bookingData.checkin} onChange={e => setBookingData({ ...bookingData, checkin: e.target.value })} />
                            </div>
                            <button type="submit" className="mt-4 bg-blue-600 text-white font-bold h-14 rounded-xl hover:bg-blue-700 transition">Confirm Booking</button>
                        </form>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default HotelBooking;

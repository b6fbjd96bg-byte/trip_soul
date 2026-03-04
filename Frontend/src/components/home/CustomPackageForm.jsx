import React, { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "../common/Reveal";
import { createBooking } from "../../services/api";

const CustomPackageForm = ({ destinations = [] }) => {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        destination: "",
        date: "",
        travelers: "",
        budget: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const bookingData = {
                tripTitle: "Custom Package Inquiry",
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                travelDate: formData.date || new Date(),
                travelers: Number(formData.travelers) || 1,
                message: `
          Origin: ${formData.origin || "Not specified"}
          Destination: ${formData.destination}
          EndDate: ${formData.endDate || "Not specified"}
          Children: ${formData.children || 0}
          Budget: ${formData.budget}
          HotelType: ${formData.hotelType || "Any"}
          Notes: ${formData.message}
        `.trim(),
                type: "custom",
                totalPrice: 0
            };

            await createBooking(bookingData);

            alert(
                `🎉 Thank you ${formData.name || "Traveler"}!\n\n` +
                `Your custom trip request for ${formData.destination} has been received.\n` +
                `Our team will contact you shortly with a personalized quote.`
            );

            setFormData({
                name: "",
                phone: "",
                email: "",
                destination: "",
                date: "",
                travelers: "",
                budget: "",
                message: "",
            });
        } catch (error) {
            console.error("Inquiry failed:", error);
            alert("Failed to send inquiry. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="bg-slate-50 py-20 px-5 md:py-24">
            <div className="mx-auto max-w-4xl">
                {/* HEADER */}
                <div className="mb-12 text-center">
                    <Reveal>
                        <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
                            ✈ Plan Your Journey
                        </span>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <h2 className="mb-3 text-3xl font-bold text-slate-800 md:text-4xl">
                            Custom <span className="text-blue-500">Trip Planner</span>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <p className="text-slate-500">
                            Tell us your travel dreams and we'll create a personalized itinerary — only tailored experiences.
                        </p>
                    </Reveal>
                </div>

                {/* FORM CARD */}
                <Reveal delay={0.3} variant="fadeUp">
                    <div className="rounded-3xl bg-white p-8 shadow-xl shadow-slate-200/50 md:p-10">
                        <form onSubmit={handleSubmit} className="flex flex-col gap-10">

                            {/* SECTION 1: JOURNEY DETAILS */}
                            <div>
                                <div className="mb-6 flex items-center gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-sm font-bold text-white">1</div>
                                    <h3 className="text-lg font-bold text-slate-800">Journey Details</h3>
                                </div>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-slate-600">From (City)</label>
                                        <div className="relative">
                                            <i className="fa-solid fa-location-dot absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                                            <input
                                                type="text"
                                                name="origin" // New field, need to handle in state
                                                placeholder="e.g. Mumbai"
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-semibold text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                                onChange={handleChange}
                                                value={formData.origin}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-slate-600">To (Destination)</label>
                                        <div className="relative">
                                            <i className="fa-solid fa-map-location-dot absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                                            <select
                                                name="destination"
                                                value={formData.destination}
                                                onChange={handleChange}
                                                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-semibold text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                                required
                                            >
                                                <option value="">Choose Destination</option>
                                                {destinations.map((d) => (<option key={d.name} value={d.name}>{d.name}</option>))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-slate-600">Start Date</label>
                                        <div className="relative">
                                            <i className="fa-regular fa-calendar absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                                            <input
                                                type="date"
                                                name="date"
                                                value={formData.date}
                                                onChange={handleChange}
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-semibold text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-slate-600">End Date</label>
                                        <div className="relative">
                                            <i className="fa-regular fa-calendar-check absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                                            <input
                                                type="date"
                                                name="endDate" // New field
                                                value={formData.endDate}
                                                onChange={handleChange}
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-semibold text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-slate-600">Adults</label>
                                        <div className="relative">
                                            <i className="fa-solid fa-user absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                                            <input
                                                type="number"
                                                name="travelers"
                                                placeholder="2"
                                                value={formData.travelers}
                                                onChange={handleChange}
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-semibold text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-slate-600">Children</label>
                                        <div className="relative">
                                            <i className="fa-solid fa-child absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                                            <input
                                                type="number"
                                                name="children" // New field
                                                placeholder="0"
                                                value={formData.children}
                                                onChange={handleChange}
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-semibold text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* SECTION 2: TRAVEL PREFERENCES */}
                            <div>
                                <div className="mb-6 flex items-center gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-sm font-bold text-white">2</div>
                                    <h3 className="text-lg font-bold text-slate-800">Travel Preferences</h3>
                                </div>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-slate-600">Budget Range</label>
                                        <div className="relative">
                                            <i className="fa-solid fa-wallet absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                                            <select
                                                name="budget"
                                                value={formData.budget}
                                                onChange={handleChange}
                                                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-semibold text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                            >
                                                <option value="">Select Budget</option>
                                                <option>Economy</option>
                                                <option>Comfort (3-4 Star)</option>
                                                <option>Luxury (5 Star)</option>
                                                <option>Ultra Luxury</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-slate-600">Hotel Preference</label>
                                        <div className="relative">
                                            <i className="fa-solid fa-hotel absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                                            <select
                                                name="hotelType" // New Field
                                                value={formData.hotelType}
                                                onChange={handleChange}
                                                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-semibold text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                            >
                                                <option value="">Any</option>
                                                <option>Resorts</option>
                                                <option>City Hotels</option>
                                                <option>Boutique</option>
                                                <option>Villas</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* SECTION 3: YOUR DETAILS */}
                            <div>
                                <div className="mb-6 flex items-center gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-sm font-bold text-white">3</div>
                                    <h3 className="text-lg font-bold text-slate-800">Your Details</h3>
                                </div>

                                <div className="grid grid-cols-1 gap-6">
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                        <div className="flex flex-col gap-2">
                                            <label className="text-sm font-medium text-slate-600">Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                placeholder="Your Name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm font-semibold text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-sm font-medium text-slate-600">Email</label>
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="name@example.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm font-semibold text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-sm font-medium text-slate-600">Phone</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                placeholder="+91 00000 00000"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm font-semibold text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-slate-600">Special Requests (Optional)</label>
                                        <textarea
                                            name="message"
                                            placeholder="Any specific places you want to visit, dietary requirements, or special occasions?"
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="min-h-[120px] w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                        />
                                    </div>
                                </div>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.99 }}
                                type="submit"
                                disabled={isSubmitting}
                                className="mt-4 w-full rounded-xl bg-gradient-to-r from-[#0ea5e9] to-[#2563eb] py-4 text-center text-lg font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:shadow-blue-500/50 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Sending Request..." : "Submit My Trip Request"}
                            </motion.button>
                        </form>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default CustomPackageForm;

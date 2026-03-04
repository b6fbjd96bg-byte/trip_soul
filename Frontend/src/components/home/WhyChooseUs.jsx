import React from "react";
import Reveal from "../common/Reveal";

const WhyChooseUs = () => {
    const features = [
        {
            icon: "fa-solid fa-shield-halved",
            color: "text-blue-500 bg-blue-50",
            title: "100% Safe & Secure",
            desc: "Your safety is our priority. Fully verified accommodations and transportation."
        },
        {
            icon: "fa-regular fa-clock",
            color: "text-teal-500 bg-teal-50",
            title: "Flexible Booking",
            desc: "Easy rescheduling and cancellation with full transparency."
        },
        {
            icon: "fa-solid fa-thumbs-up",
            color: "text-green-500 bg-green-50",
            title: "Best Price Guarantee",
            desc: "We match any competitor's price. No hidden costs, ever."
        },
        {
            icon: "fa-solid fa-headset",
            color: "text-indigo-500 bg-indigo-50",
            title: "24/7 Support",
            desc: "Round-the-clock assistance before, during, and after your trip."
        },
        {
            icon: "fa-solid fa-location-dot",
            color: "text-purple-500 bg-purple-50",
            title: "Local Expertise",
            desc: "Partnered with local guides who know every hidden gem."
        },
        {
            icon: "fa-regular fa-credit-card",
            color: "text-pink-500 bg-pink-50",
            title: "Easy Payments",
            desc: "Multiple payment options including EMI and pay later."
        }
    ];

    return (
        <section className="bg-white py-24">
            <div className="mx-auto max-w-[1200px] px-5">
                {/* Header */}
                <div className="text-center mb-16">
                    <Reveal>
                        <h2 className="mb-4 font-serif text-4xl font-bold text-slate-900">
                            Travel With <span className="text-blue-500">Confidence</span>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                            We go above and beyond to make your travel experience seamless, safe, and memorable.
                        </p>
                    </Reveal>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <Reveal
                            key={index}
                            delay={index * 0.1}
                            variant="scaleIn"
                            className="group flex flex-col items-start p-8 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-blue-100"
                        >
                            <div className={`mb-6 h-14 w-14 flex items-center justify-center rounded-2xl text-2xl transition-transform duration-300 group-hover:scale-110 ${feature.color}`}>
                                <i className={feature.icon}></i>
                            </div>
                            <h3 className="mb-3 text-lg font-bold text-slate-900">{feature.title}</h3>
                            <p className="text-sm leading-relaxed text-slate-500">
                                {feature.desc}
                            </p>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;

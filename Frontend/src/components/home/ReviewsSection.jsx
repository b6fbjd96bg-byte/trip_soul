import React from "react";
import Reveal from "../common/Reveal";

const ReviewsSection = () => (
    <Reveal className="py-[70px] px-[80px] bg-gradient-to-b from-white to-[#f6f9ff] text-center md:px-5 md:py-[50px]">
        <div>
            <h2 className="text-[32px] font-extrabold mb-3.5 text-[#0b2545] md:text-[26px]">Trusted by <span>50,000+</span> travelers</h2>
            <div className="flex justify-center items-center gap-3.5 mb-10">
                <span className="text-4xl font-black text-primary">4.8</span>
                <span className="text-xl text-[#ffc107] tracking-widest">★★★★★</span>
                <span className="text-sm text-[#555]">12,430 reviews</span>
            </div>
            <div className="mb-10 flex justify-center gap-6 text-sm font-medium text-[#555] flex-wrap">
                <span>🔒 Secure Payments</span><span>📞 24/7 Support</span><span>💸 Easy Refunds</span>
            </div>
            <div className="grid grid-cols-1 gap-[26px] max-w-[1100px] mx-auto md:grid-cols-3">
                {[
                    { name: "Rohit", date: "Jan 2026", text: "Smooth booking and excellent support. Highly recommended." },
                    { name: "Ananya", date: "Dec 2025", text: "Exactly like international travel platforms. Loved the experience!" },
                    { name: "David", date: "Dec 2025", text: "Secure payments, instant confirmation and great deals." }
                ].map((r, i) => (
                    <div key={i} className="bg-white p-[26px_28px] rounded-[18px] shadow-[0_12px_30px_rgba(0,0,0,0.1)] text-left transition-transform hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(0,0,0,0.18)]">
                        <div className="mb-3 flex gap-3 items-center">
                            <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#1e88e5] font-bold text-white">{r.name[0]}</div>
                            <div><strong className="block text-[15px] font-bold text-[#0b2545]">{r.name} · {r.date}</strong></div>
                        </div>
                        <p className="text-[14.5px] leading-[1.6] text-[#555]">{r.text}</p>
                    </div>
                ))}
            </div>
        </div>
    </Reveal>
);

export default ReviewsSection;

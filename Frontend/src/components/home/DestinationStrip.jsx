import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "../../utils/animations";

const DestinationStrip = ({ destinations }) => {
    const ref = useRef(null);
    const navigate = useNavigate();

    const scroll = (dir) => {
        if (ref.current) {
            ref.current.scrollBy({ left: dir === "left" ? -350 : 350, behavior: "smooth" });
        }
    }

    if (!destinations) return null;

    return (
        <section className="destination-section relative z-10 mt-10 mb-12 flex items-center justify-center px-4 md:mt-12 md:px-0">
            <div className="relative w-full max-w-[1200px] rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/40 md:rounded-none md:bg-transparent md:shadow-none md:p-2">
                <button
                    className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-700 shadow-md transition-all hover:bg-blue-600 hover:text-white disabled:opacity-0 md:hidden"
                    onClick={() => scroll("left")}
                >
                    <i className="fa-solid fa-chevron-left"></i>
                </button>

                <motion.div
                    className="flex w-full gap-8 overflow-x-auto scroll-smooth px-4 pb-2 pt-2 scrollbar-none md:gap-6"
                    ref={ref}
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {destinations.map((d, i) => (
                        <motion.div
                            variants={fadeUp}
                            className="group flex min-w-[90px] cursor-pointer flex-col items-center gap-3 transition-all duration-300 md:min-w-[70px]"
                            key={i}
                            onClick={() => navigate(`/destination/${d.name.toLowerCase()}`)}
                        >
                            <div className={`relative flex h-[80px] w-[80px] items-center justify-center rounded-full border-2 border-transparent transition-all group-hover:scale-110 group-hover:shadow-lg md:h-[60px] md:w-[60px] ${d.color}`}>
                                <i className={`${d.icon} text-3xl md:text-2xl`}></i>
                            </div>
                            <span className="text-sm font-semibold text-slate-600 transition-colors group-hover:text-blue-600 md:text-xs">{d.name}</span>
                        </motion.div>
                    ))}
                </motion.div>

                <button
                    className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-700 shadow-md transition-all hover:bg-blue-600 hover:text-white md:hidden"
                    onClick={() => scroll("right")}
                >
                    <i className="fa-solid fa-chevron-right"></i>
                </button>
            </div>
        </section>
    );
};

export default DestinationStrip;

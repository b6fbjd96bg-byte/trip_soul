import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "../../utils/animations";
import Reveal from "../common/Reveal";

const PackageSection = ({ id, title, subtitle, packages = [] }) => {
    const sectionRef = useRef(null);
    const sliderRef = useRef(null);
    const navigate = useNavigate();

    const scroll = (dir) => {
        if (!sliderRef.current) return;
        sliderRef.current.scrollBy({
            left: dir === "left" ? -700 : 700,
            behavior: "smooth",
        });
    };

    return (
        <section
            className="package-section mx-auto my-10 max-w-[1200px] px-5"
            id={id}
            ref={sectionRef}
        >
            <Reveal className="section-header mb-5 flex items-end justify-between">
                <div>
                    <h2 className="mb-2 font-serif text-3xl font-bold text-slate-900 md:text-2xl">
                        {title}
                    </h2>
                    <p className="text-slate-500">{subtitle}</p>
                </div>
            </Reveal>

            <div className="slider-wrap relative">
                <button
                    className="absolute -left-3 top-[45%] z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-base text-[#333] shadow-[0_2px_10px_rgba(0,0,0,0.1)] transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white md:hidden"
                    onClick={() => scroll("left")}
                >
                    <i className="fa-solid fa-angle-left"></i>
                </button>

                <motion.div
                    className="card-list flex gap-[25px] overflow-x-auto pb-[30px] pt-[10px] px-[5px] scroll-smooth scrollbar-none snap-x snap-mandatory"
                    ref={sliderRef}
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ staggerChildren: 0.12, delayChildren: 0.08 }}
                >
                    {packages.length > 0 ? (
                        packages.map((p) => {
                            const uniqueKey = p.alias || p.id || p._id;
                            const slug = p.alias || p.id || p._id;

                            const avgRating = p.rating || 4.8;
                            const reviews = p.reviews || 120;
                            const duration = p.duration || "5 Days";

                            if (!uniqueKey) {
                                console.warn("Package missing identifier:", p);
                                return null;
                            }

                            return (
                                <motion.div
                                    key={uniqueKey}
                                    variants={fadeUp}
                                    whileHover="hover"
                                    initial="rest"
                                    animate="rest"
                                    className="travel-card group relative min-w-full max-w-full flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 snap-center md:min-w-[320px] md:max-w-[320px]"
                                    onClick={() => navigate(`/trips/${slug}`)}
                                >
                                    <div className="card-img relative h-[220px] w-full overflow-hidden md:h-[250px]">
                                        <motion.img
  src={p.img || "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600"}
  alt={p.title}
  className="h-full w-full object-cover"
  onError={(e) => {
    const fallbackImages = [
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600", // mountains
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600", // beach
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600", // nature valley
  
];
    const random =
      fallbackImages[Math.floor(Math.random() * fallbackImages.length)];

    e.target.src = random;
  }}
  variants={{
      rest: { scale: 1 },
      hover: {
          scale: 1.1,
          transition: {
              duration: 0.6,
              ease: "easeOut",
          },
      },
  }}
/>

                                        <span className="absolute right-3 top-3 z-10 rounded-lg bg-white/80 px-3 py-1 text-[11px] font-semibold text-[#2563eb] backdrop-blur-md shadow-sm">
                                            20% OFF
                                        </span>

                                        <motion.div
                                            className="absolute inset-0 flex items-end justify-start bg-gradient-to-t from-black/80 via-transparent to-transparent p-4"
                                            variants={{
                                                rest: { opacity: 0 },
                                                hover: {
                                                    opacity: 1,
                                                    transition: { duration: 0.3 },
                                                },
                                            }}
                                        >
                                            <motion.h3
                                                className="text-lg font-bold text-white shadow-sm"
                                                variants={{
                                                    rest: { y: 10, opacity: 0 },
                                                    hover: {
                                                        y: 0,
                                                        opacity: 1,
                                                        transition: {
                                                            duration: 0.3,
                                                            delay: 0.1,
                                                        },
                                                    },
                                                }}
                                            >
                                                {p.title}
                                            </motion.h3>
                                        </motion.div>
                                    </div>

                                    <motion.div
                                        className="card-body p-4"
                                        variants={{
                                            rest: { y: 0 },
                                            hover: {
                                                y: -5,
                                                transition: { duration: 0.3 },
                                            },
                                        }}
                                    >
                                        <h3 className="mb-1.5 overflow-hidden text-ellipsis whitespace-nowrap text-[17px] font-semibold text-[#222]">
                                            {p.title}
                                        </h3>

                                        <div className="mb-2 flex items-center justify-between text-sm text-[#475569]">
                                            <span className="flex items-center gap-1 font-semibold text-[#f59e0b]">
                                                ⭐ {avgRating}
                                                <span className="font-medium text-[#6b7280]">
                                                    ({reviews})
                                                </span>
                                            </span>

                                            <span className="flex items-center gap-1.5 text-[#374151]">
                                                <i className="fa-regular fa-clock"></i>{" "}
                                                {duration}
                                            </span>
                                        </div>

                                        <div className="mt-1.5 flex items-center justify-between">
                                            <div className="text-xl font-bold text-primary">
                                                {p.price}
                                                <span className="ml-1 text-[13px] font-medium text-[#64748b]">
                                                    / person
                                                </span>
                                            </div>

                                            <motion.button
                                                whileHover={{
                                                    scale: 1.1,
                                                    backgroundColor: "#2563eb",
                                                }}
                                                whileTap={{ scale: 0.9 }}
                                                className="rounded-full bg-slate-900 px-5 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-md transition-colors"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigate(`/trips/${slug}`);
                                                }}
                                            >
                                                View
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            );
                        })
                    ) : (
                        <div className="w-full py-10 text-center text-gray-500">
                            No trips found. Try a different destination.
                        </div>
                    )}
                </motion.div>

                <button
                    className="absolute -right-3 top-[45%] z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-base text-[#333] shadow-[0_2px_10px_rgba(0,0,0,0.1)] transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white md:hidden"
                    onClick={() => scroll("right")}
                >
                    <i className="fa-solid fa-angle-right"></i>
                </button>
            </div>
        </section>
    );
};

export default PackageSection;
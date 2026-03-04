import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { staggerContainer, scaleIn } from "../../utils/animations";
import Reveal from "../common/Reveal";

const FeaturedDestinations = ({ destinations }) => {
    const navigate = useNavigate();
    if (!destinations || destinations.length === 0) return null;

   const fallbackImages = [
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600", // mountains
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600", // beach
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600", // nature
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1600"  // paris
];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-[1200px] mx-auto px-5">
                <div className="mb-10 text-center">
                    <Reveal>
                        <h2 className="mb-3 font-serif text-3xl font-bold text-slate-900 md:text-4xl">
                            Top Destinations
                        </h2>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <p className="text-slate-500">
                            Explore the world's most breathtaking places
                        </p>
                    </Reveal>
                </div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {destinations.slice(0, 4).map((d, i) => (
                        <motion.div
                            key={i}
                            variants={scaleIn}
                            whileHover="hover"
                            onClick={() =>
                                navigate(`/destination/${d.name.toLowerCase()}`)
                            }
                            className="group relative h-[300px] cursor-pointer overflow-hidden rounded-2xl shadow-lg"
                        >
                            <motion.img
                                loading="lazy"
                                src={
                                    d.heroImage ||
                                    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600"
                                }
                                alt={d.name}
                                className="h-full w-full object-cover"
                                onError={(e) => {
                                    const random =
                                        fallbackImages[
                                            Math.floor(
                                                Math.random() *
                                                    fallbackImages.length
                                            )
                                        ];
                                    e.target.src = random;
                                }}
                                variants={{
                                    hover: {
                                        scale: 1.1,
                                        transition: {
                                            duration: 0.8,
                                            ease: "easeOut",
                                        },
                                    },
                                }}
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                            <motion.div
                                className="absolute bottom-0 left-0 p-6 text-white"
                                variants={{
                                    hover: {
                                        y: -5,
                                        transition: { duration: 0.3 },
                                    },
                                }}
                            >
                                <h3 className="text-2xl font-bold mb-1">
                                    {d.name}
                                </h3>
                                <p className="text-sm opacity-90 line-clamp-1">
                                    {d.tagline}
                                </p>
                            </motion.div>
                        </motion.div>
                    ))}
                </motion.div>

                <div className="text-center mt-10">
                    <button className="rounded-full border-2 border-slate-200 px-8 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:border-slate-900 hover:text-slate-900 hover:bg-slate-50">
                        View All Destinations
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedDestinations;
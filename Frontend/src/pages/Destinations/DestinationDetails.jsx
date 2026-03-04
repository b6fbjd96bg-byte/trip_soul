import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api, { getDestination } from "../../services/api";
import { getReviews } from "../../utils/reviewStorage";
import ReviewCard from "../../components/cards/ReviewCard";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop";

const DestinationDetails = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const alias = name?.toLowerCase();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [packages, setPackages] = useState([]);
  const [packagesLoading, setPackagesLoading] = useState(false);

  useEffect(() => {
    if (!alias) return;
    setLoading(true);
    getDestination(alias)
      .then((data) => {
        setDestination(data || null);
        setLoading(false);
      })
      .catch(() => {
        setDestination(null);
        setLoading(false);
      });
  }, [alias]);

  useEffect(() => {
    if (!alias) return;
    setPackagesLoading(true);
    api
      .get(`/packages/by-destination/${alias}`)
      .then((res) => {
        setPackages(res?.data?.data || []);
        setPackagesLoading(false);
      })
      .catch(() => {
        setPackages([]);
        setPackagesLoading(false);
      });
  }, [alias]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <div className="h-12 w-12 animate-spin rounded-full border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-700">Destination not found</h2>
      </div>
    );
  }

  const allReviews = getReviews() || [];
  const userReviews = allReviews.filter((r) => r.destinationId === alias);

  return (
    <div className="bg-white text-gray-900">

      {/* HERO */}
      <section
        className="relative h-[30vh] flex items-center justify-center"
        style={{
          backgroundImage: `url(${
            destination.heroImage?.startsWith("http")
              ? destination.heroImage
              : FALLBACK_IMAGE
          })`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center px-6 max-w-2xl">
          <h1 className="text-4xl font-extrabold text-white drop-shadow-md">
            {destination.name}
          </h1>
          <p className="mt-2 text-lg text-white/90 italic tracking-wide">
            {destination.tagline}
          </p>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Why Visit {destination.name}?
        </h2>
        <div className="bg-gradient-to-r from-indigo-50 via-white to-indigo-50 rounded-2xl shadow-lg p-10">
          <p className="text-lg leading-relaxed text-gray-700 font-serif italic">
            {destination.overview}
          </p>
        </div>
      </section>

      {/* SIGNATURE EXPERIENCES */}
<section className="bg-gradient-to-b from-gray-50 to-white py-12">
  <div className="max-w-5xl mx-auto px-6">
    <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800">
      Signature Experiences
    </h2>

    <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {(destination.experiences || []).map((exp, i) => (
        <div
          key={i}
          className="relative bg-white rounded-lg shadow-sm hover:shadow-md transition transform hover:-translate-y-1 duration-300 overflow-hidden"
        >
          {/* Accent bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400"></div>

          <div className="relative z-10 flex flex-col items-center p-5 text-center">
            {/* Icon */}
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-indigo-100 text-indigo-600 text-xl mb-3 shadow-inner">
              {exp.icon}
            </div>

            {/* Title */}
            <h3 className="text-sm md:text-base font-semibold text-gray-800">
              {exp.title}
            </h3>

            {/* Description */}
            <p className="mt-2 text-xs text-gray-600 leading-relaxed font-serif italic">
              {exp.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* PACKAGES */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800">
            Handpicked Packages
          </h2>

          {packagesLoading ? (
            <div className="mt-8 flex justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-indigo-600"></div>
            </div>
          ) : packages.length === 0 ? (
            <p className="mt-8 text-center text-gray-500">No packages available.</p>
          ) : (
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg) => (
                <div
                  key={pkg.alias}
                  onClick={() => navigate(`/trips/${pkg.alias}`)}
                  className="group cursor-pointer bg-white rounded-lg shadow-sm hover:shadow-md transition overflow-hidden"
                >
                  <img
                    src={
                      pkg.heroImg?.startsWith("http")
                        ? pkg.heroImg
                        : FALLBACK_IMAGE
                    }
                    alt={pkg.title}
                    onError={(e) => (e.target.src = FALLBACK_IMAGE)}
                    className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold text-gray-800 group-hover:text-indigo-600 transition">
                        {pkg.title}
                      </h3>
                      <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">
                        ⭐ {pkg.rating || 4.8}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-gray-500">{pkg.duration}</p>

                    <div className="mt-3 flex items-center justify-between">
                      <div>
                        <span className="text-sm font-bold text-gray-800">
                          {pkg.price}
                        </span>
                        {pkg.oldPrice && (
                          <span className="ml-2 text-gray-400 line-through text-xs">
                            {pkg.oldPrice}
                          </span>
                        )}
                      </div>

                      <button className="px-3 py-1 border border-indigo-600 rounded-full text-xs font-medium text-indigo-600 hover:bg-indigo-600 hover:text-white transition">
                        Explore
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      {/* GALLERY */}
<section className="py-20 bg-gradient-to-b from-white to-gray-100 overflow-hidden">
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-3xl font-bold text-center text-gray-800">
      Moments from {destination.name}
    </h2>

    <p className="text-center text-gray-500 mt-2 mb-12">
      A glimpse of the beauty that awaits you
    </p>

    <div className="flex flex-wrap justify-center gap-5">
      {(destination.gallery || [
        FALLBACK_IMAGE,
        FALLBACK_IMAGE,
        FALLBACK_IMAGE,
        FALLBACK_IMAGE,
        FALLBACK_IMAGE,
        FALLBACK_IMAGE,
      ]).map((img, index) => (
        <div
          key={index}
          className={`
            relative w-40 h-40 bg-white p-2 shadow-lg
            transition duration-500
            hover:-translate-y-4 hover:rotate-0 hover:scale-105
            ${index % 2 === 0 ? "rotate-[-3deg]" : "rotate-[3deg]"}
            ${index % 3 === 0 ? "mt-4" : ""}
          `}
        >
          {/* Pin */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-red-500 rounded-full shadow z-20"></div>

          <img
            src={img.startsWith("http") ? img : FALLBACK_IMAGE}
            alt="gallery"
            onError={(e) => (e.target.src = FALLBACK_IMAGE)}
            className="w-full h-full object-cover rounded-sm"
          />
        </div>
      ))}
    </div>
  </div>
</section>
{/* VIBE TAGS */}
<section className="py-12 bg-white">
  <div className="max-w-5xl mx-auto px-6 text-center">
    <h2 className="text-2xl font-bold text-gray-800 mb-6">
      Destination Vibes
    </h2>

    <div className="flex flex-wrap justify-center gap-4">
      {(destination.vibeTags || []).map((tag, index) => (
        <span
          key={index}
          className="px-5 py-2 bg-indigo-50 text-indigo-600 rounded-full text-sm font-semibold shadow-sm hover:bg-indigo-600 hover:text-white transition"
        >
          {tag}
        </span>
      ))}
    </div>
  </div>
</section>
{/* REVIEWS */}
<section className="bg-gray-50 py-20">
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-3xl font-bold text-center text-gray-800">
      Traveler Reviews
    </h2>

    {userReviews.length === 0 ? (
      <p className="mt-8 text-center text-gray-500">
        No reviews available for this destination.
      </p>
    ) : (
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {userReviews.map((review, index) => (
          <div
            key={review._id || index}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-800">
                {review.name || "Traveler"}
              </h4>

              <span className="text-yellow-500 font-medium">
                ⭐ {review.rating || 4.5}
              </span>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">
              {review.comment || review.review}
            </p>
          </div>
        ))}
      </div>
    )}
  </div>
</section>

    </div>
  );
};

export default DestinationDetails;

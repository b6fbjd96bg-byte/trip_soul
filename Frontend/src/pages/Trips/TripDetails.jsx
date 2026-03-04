import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPackage, getRelatedPackages } from "../../services/api";
import Login from "../Auth/Login";
import { AnimatePresence } from "framer-motion";

/* ⭐ STAR RATING */
const StarRating = ({ rating }) => (
  <div className="flex gap-0.5 text-yellow-400">
    {[1, 2, 3, 4, 5].map((s) => (
      <span
        key={s}
        className={s <= rating ? "text-yellow-400" : "text-gray-300"}
      >
        ★
      </span>
    ))}
  </div>
);

const TripDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("itinerary");
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);

  // ✅ NEW STATE FOR RELATED PACKAGES
  const [relatedTrips, setRelatedTrips] = useState([]);

  /* ================= FETCH MAIN PACKAGE ================= */
  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchPackage = async () => {
      try {
        if (!id) {
          setTrip(null);
          setLoading(false);
          return;
        }

        const packageData = await getPackage(id.toLowerCase());
        setTrip(packageData || null);
      } catch (error) {
        console.error("Package fetch failed:", error);
        setTrip(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPackage();
  }, [id]);

  /* ================= FETCH RELATED PACKAGES ================= */
  useEffect(() => {
    if (!trip?.destinationAlias || !trip?.alias) return;

    const fetchRelated = async () => {
      try {
        const data = await getRelatedPackages(
          trip.destinationAlias,
          trip.alias
        );

        setRelatedTrips(data || []);
      } catch (error) {
        console.error("Related packages fetch failed:", error);
        setRelatedTrips([]);
      }
    };

    fetchRelated();
  }, [trip]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">
            Trip Not Found
          </h2>
          <p className="text-gray-500">
            The trip you are looking for does not exist.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="mt-4 rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }
  /* ================= BOOK ================= */
  const handleBookNow = () => {
    const user = localStorage.getItem("user");
    if (!user) {
      setShowLogin(true);
      return;
    }

    navigate("/book", {
      state: {
        trip: {
          title: trip.title,
          duration: trip.duration,
          location: trip.location,
          price: trip.price,
          img: trip.heroImg,
        },
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-24 md:pb-0">

      {/* ================= HERO ================= */}
      {/* ================= HERO ================= */}
<section className="relative h-[65vh] w-full overflow-hidden md:h-[50vh]">

  <div className="relative h-full w-full">
    <img
      src={trip?.heroImg}
      alt={trip?.title}
      className="h-full w-full object-cover transition-transform duration-[1500ms] scale-105"
    />

    {/* Enhanced Gradient Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/20" />
  </div>

  <div className="absolute bottom-0 left-0 z-[2] w-full p-4 md:p-10">
    <div className="mx-auto max-w-7xl">
      <div className="animate-fade-in-up">

        {/* Location Badge */}
        <span className="mb-3 inline-block rounded-full bg-white/20 backdrop-blur-md border border-white/30 px-4 py-1.5 text-[11px] md:text-xs font-bold uppercase tracking-widest text-white shadow-md">
          {trip.location || "Premium Package"}
        </span>

        {/* Title */}
        <h1 className="mb-3 font-serif text-3xl font-bold leading-tight text-white drop-shadow-xl md:mb-4 md:text-5xl lg:text-6xl">
          {trip.title}
        </h1>

        {/* Info Row */}
        <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-white/90 md:gap-6 md:text-lg">

          {/* Duration */}
          <span className="flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-1.5">
            <i className="fa-regular fa-clock text-white/80"></i>
            {trip.duration}
          </span>

          {/* Rating */}
          <span className="flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-1.5">
            <i className="fa-solid fa-star text-yellow-400"></i>
            {trip.rating}
            <span className="text-white/70">
              ({trip.reviews} Reviews)
            </span>
          </span>

          {/* Price Badge (Added enhancement) */}
          <span className="flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-1.5 font-semibold">
            Starting at {trip.price}
          </span>

        </div>
      </div>
    </div>
  </div>
</section>

      {/* ================= MAIN ================= */}
      <section className="relative z-[10] -mt-6 mx-auto grid max-w-7xl gap-8 px-4 md:-mt-12 md:grid-cols-[2fr_1fr] md:px-8 lg:gap-12">

        {/* ================= LEFT ================= */}
        <div>

          {/* ===== DESCRIPTION & HIGHLIGHTS ===== */}
          <div className="mb-6 overflow-hidden rounded-2xl bg-white shadow-lg shadow-slate-200/50 md:mb-10 lg:p-8 p-6">
            <h2 className="mb-4 font-serif text-xl font-bold text-slate-900 md:mb-6 md:text-2xl">
              About this Trip
            </h2>

            <p className="mb-6 text-[15px] leading-7 text-slate-600 md:mb-8 md:text-lg md:leading-loose text-justify">
              {trip.description}
            </p>

            {trip.highlights && (
              <div className="rounded-xl bg-slate-50 p-5 md:p-6">
                <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Highlights
                </h3>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {trip.highlights.slice(0, 8).map((h, i) => (
                    <span
                      key={i}
                      className="flex items-center gap-2 rounded-lg bg-white border border-blue-100 px-3 py-1.5 text-xs md:text-sm font-semibold text-blue-700 shadow-sm transition-transform hover:-translate-y-0.5"
                    >
                      <i className="fa-solid fa-check text-blue-500"></i> {h}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ===== TABS ===== */}
          <div className="sticky top-[70px] z-20 mb-6 bg-[#f8f9fa]/95 backdrop-blur-sm pt-2 md:relative md:top-0 md:bg-transparent md:pt-0">
            <div className="flex w-full gap-2 overflow-x-auto rounded-xl bg-white p-1.5 shadow-sm scrollbar-hide md:gap-4 md:bg-transparent md:p-0 md:shadow-none">
              {["itinerary", "inclusions", "exclusions"].map((tab) => (
                <button
                  key={tab}
                  className={`flex-1 min-w-[100px] rounded-lg px-4 py-2.5 text-sm font-bold capitalize transition-all md:flex-none md:rounded-full md:px-6 md:text-base ${
                    activeTab === tab
                      ? "bg-slate-900 text-white shadow-md transform scale-105"
                      : "bg-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-700"
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          {/* ================= TAB CONTENT ================= */}
          <div className="min-h-[300px] animate-in slide-in-from-bottom-4 fade-in duration-500">
            
            {/* ===== ITINERARY ===== */}
            {activeTab === "itinerary" && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="mb-6 md:mb-8 text-xl font-bold font-serif text-slate-900">
                  Day-wise Itinerary
                </h3>

                <div className="space-y-0">
                  {(trip?.itinerary || []).map((day, i) => (
                    <div
                      key={i}
                      className="group relative ml-2 border-l-2 border-dashed border-slate-200 pb-10 pl-8 last:border-0 last:pb-0 md:ml-4 md:pl-10"
                    >
                      <div className="absolute -left-[17px] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 border-2 border-white text-base shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 md:-left-[19px] md:h-10 md:w-10">
                        {i === 0
                          ? "✈️"
                          : i === (trip?.itinerary?.length || 0) - 1
                          ? "👋"
                          : "📍"}
                      </div>

                      <div className="relative -top-1.5 transition-all group-hover:translate-x-1">
                        <span className="mb-2 inline-block rounded bg-slate-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-700">
                          Day {day?.day}
                        </span>
                        <h4 className="mb-2 text-lg font-bold text-slate-900">
                          {day?.title}
                        </h4>
                        <p className="text-sm leading-7 text-slate-600">
                          {day?.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ===== INCLUSIONS ===== */}
            {activeTab === "inclusions" && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="mb-6 text-xl font-bold text-slate-900">
                  What’s Included
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  {(trip?.inclusions || []).map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3 rounded-lg bg-green-50/50 border border-green-100/50"
                    >
                      <div className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-green-100 text-green-600">
                        <i className="fa-solid fa-check text-[10px]"></i>
                      </div>
                      <span className="text-sm font-medium text-slate-700">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ===== EXCLUSIONS ===== */}
            {activeTab === "exclusions" && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="mb-6 text-xl font-bold text-slate-900">
                  What’s Not Included
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  {(trip?.exclusions || []).map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3 rounded-lg bg-red-50/50 border border-red-100/50"
                    >
                      <div className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-red-100 text-red-600">
                        <i className="fa-solid fa-xmark text-[10px]"></i>
                      </div>
                      <span className="text-sm font-medium text-slate-700">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div> 
                {/* ================= RIGHT (SIDEBAR) ================= */}
        <div className="relative hidden md:block">
          <div className="sticky top-28 space-y-6">

            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-xl shadow-slate-200/60 ring-1 ring-black/5">
              
              <div className="mb-6">
                <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                  Total Price
                </div>

                <div className="flex items-baseline gap-3">
                  <div className="font-serif text-4xl font-bold text-slate-900">
                    {trip?.price}
                  </div>
                  <span className="text-sm font-medium text-slate-400 line-through decoration-slate-300 decoration-2">
                    {trip?.oldPrice}
                  </span>
                </div>

                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-700">
                  <i className="fa-solid fa-tag"></i> Best Price Guaranteed
                </div>
              </div>

              <div className="mb-8 grid grid-cols-2 gap-3">
                <div className="group rounded-xl bg-slate-50 p-4 text-center transition-colors hover:bg-blue-50">
                  <i className="fa-regular fa-calendar mb-2 block text-xl text-blue-600 group-hover:scale-110 transition-transform"></i>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Duration
                  </span>
                  <span className="block text-sm font-bold text-slate-900">
                    {trip?.duration}
                  </span>
                </div>

                <div className="group rounded-xl bg-slate-50 p-4 text-center transition-colors hover:bg-blue-50">
                  <i className="fa-solid fa-user-group mb-2 block text-xl text-blue-600 group-hover:scale-110 transition-transform"></i>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Group Size
                  </span>
                  <span className="block text-sm font-bold text-slate-900">
                    Min 2 Pax
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  className="w-full transform rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 py-4 font-bold text-white shadow-lg shadow-slate-900/20 transition-all hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
                  onClick={handleBookNow}
                >
                  Book This Trip
                </button>

                <button className="w-full rounded-xl border-2 border-slate-100 py-3.5 font-bold text-slate-600 transition-colors hover:border-slate-200 hover:bg-slate-50">
                  <i className="fa-brands fa-whatsapp mr-2 text-green-500 text-lg"></i>
                  Talk to Expert
                </button>
              </div>

              <div className="mt-6 border-t border-gray-100 pt-5 text-center">
                <p className="flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
                  <i className="fa-solid fa-shield-halved text-green-500"></i>
                  Local Certified Guides included
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-white shadow-lg">
              <h4 className="mb-2 font-bold text-lg">Need Help?</h4>
              <p className="text-sm text-blue-100 mb-4 leading-relaxed">
                Not sure if this trip is for you? Our travel experts can help
                customize your experience.
              </p>
              <a
                href="tel:+1234567890"
                className="inline-flex items-center gap-2 font-bold hover:underline"
              >
                <i className="fa-solid fa-phone"></i> +91 98765 43210
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ================= MOBILE BOTTOM BAR ================= */}
      <div className="fixed bottom-0 left-0 z-50 w-full border-t border-gray-200 bg-white p-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:hidden safe-area-bottom">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <div className="text-xs font-bold text-slate-500 uppercase">
              Total Price
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-slate-900">
                {trip?.price}
              </span>
              <span className="text-xs text-slate-400 line-through">
                {trip?.oldPrice}
              </span>
            </div>
          </div>

          <button
            onClick={handleBookNow}
            className="flex-1 rounded-lg bg-slate-900 px-4 py-3 text-sm font-bold text-white shadow-lg active:scale-95"
          >
            Book Now
          </button>
        </div>
      </div>
      {/* ================= RELATED PACKAGES ================= */}
{relatedTrips.length > 0 && (
  <section className="bg-gray-50 py-16 px-4 md:py-20">
    <div className="mx-auto max-w-7xl">

      {/* Section Header */}
      <div className="text-center mb-12">
        <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
          You May Also Like
        </span>
        <h2 className="mt-2 font-serif text-2xl md:text-4xl font-bold text-slate-900">
          More Trips in {trip.location}
        </h2>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {relatedTrips.map((item) => (
          <div
            key={item.alias}
            onClick={() => navigate(`/trips/${item.alias}`)}
            className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition duration-300"
          >
            {/* Image */}
            <div className="h-52 overflow-hidden">
              <img
                src={item.heroImg}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition">
                {item.title}
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                {item.duration}
              </p>

              <div className="flex items-center justify-between mt-4">
                <span className="font-bold text-blue-600">
                  {item.price}
                </span>

                <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                  ⭐ {item.rating || 4.5}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  </section>
)}

      {/* ================= TESTIMONIALS ================= */}
      <section className="bg-white py-16 px-4 md:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <span className="mb-2 block text-sm font-bold uppercase tracking-widest text-blue-600">
            Reviews
          </span>

          <h2 className="mb-10 font-serif text-2xl font-bold text-slate-900 md:mb-16 md:text-4xl">
            What Our Travelers Say
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(trip?.testimonials || []).length > 0 ? (
              (trip?.testimonials || []).map((t, i) => (
                <div
                  key={i}
                  className="relative rounded-2xl bg-slate-50 p-8 text-left transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="absolute -top-6 left-8 h-12 w-12 overflow-hidden rounded-full border-4 border-white shadow-sm">
                    <img
                      className="h-full w-full object-cover"
                      src={
                        t?.img ||
                        "https://randomuser.me/api/portraits/lego/1.jpg"
                      }
                      alt={t?.name}
                    />
                  </div>

                  <div className="mt-4 mb-3 flex items-center gap-1">
                    {[...Array(5)].map((_, starIndex) => (
                      <i
                        key={starIndex}
                        className={`fa-solid fa-star text-xs ${
                          starIndex < (t?.rating || 5)
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                      ></i>
                    ))}
                  </div>

                  <p className="mb-4 text-sm leading-relaxed text-slate-600 italic">
                    "{t?.text || t?.review}"
                  </p>

                  <h4 className="font-bold text-slate-900 text-sm">
                    {t?.name}
                  </h4>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center text-gray-500 italic">
                No reviews yet.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= LOGIN MODAL ================= */}
      <AnimatePresence>
        {showLogin && (
          <Login
            onClose={() => setShowLogin(false)}
            onLoginSuccess={() => {
              setShowLogin(false);
              navigate("/book", {
                state: {
                  trip: {
                    title: trip?.title,
                    duration: trip?.duration,
                    location: trip?.location,
                    price: trip?.price,
                    img: trip?.heroImg,
                  },
                },
              });
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default TripDetails;
import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import PageTransition from "../../components/common/PageTransition";

export default function Blogs() {
  const navigate = useNavigate();
  const revealRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0", "translate-y-16");
            entry.target.classList.add("opacity-100", "translate-y-0");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -80px 0px" }
    );

    revealRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const revealClass =
    "opacity-0 translate-y-16 transition-all duration-700 ease-out";

  return (
    <div className="bg-gray-100">

      {/* ================= HERO ================= */}
      <section
        className="relative h-[60vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80)",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div
          ref={(el) => (revealRefs.current[0] = el)}
          className={`relative h-full flex items-center justify-center text-center px-6 ${revealClass}`}
        >
          <div className="max-w-3xl text-white">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Travel Stories That Inspire Real Journeys
            </h1>
            <p className="mt-4 text-gray-200 leading-relaxed">
              From breathtaking destinations to practical travel advice, our blog
              helps you plan smarter, travel deeper, and create unforgettable memories.
            </p>
            <button
              onClick={() => navigate("/contact")}
              className="mt-6 bg-lime-500 hover:bg-lime-600 text-black px-6 py-3 rounded-md text-sm font-semibold"
            >
              Plan Your Trip With Experts
            </button>
          </div>
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <PageTransition className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10">

          {/* ================= LEFT CONTENT ================= */}
          <div className="lg:col-span-2 space-y-14">

            {/* ================= BLOG GRID ================= */}
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Best Time to Visit Bali",
                  desc:
                    "Learn when to visit Bali for perfect weather, fewer crowds, and unforgettable beach experiences.",
                  img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
                },
                {
                  title: "Budget Travel Tips for 2026",
                  desc:
                    "Travel smarter with proven budget hacks that help you explore more without overspending.",
                  img: "https://images.unsplash.com/photo-1500534314209-a26db0f5c9d6?auto=format&fit=crop&w=800&q=80",
                },
                {
                  title: "How to Book Cheap Flights",
                  desc:
                    "Discover insider strategies to find cheap flights and avoid common booking mistakes.",
                  img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
                },
                {
                  title: "Slow Travel Experiences",
                  desc:
                    "Why slow travel creates deeper cultural connections and more meaningful journeys.",
                  img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
                },
              ].map((blog, i) => (
                <div
                  key={i}
                  ref={(el) => (revealRefs.current[1 + i] = el)}
                  className={`bg-white rounded-lg overflow-hidden shadow hover:shadow-lg cursor-pointer ${revealClass}`}
                >
                  <img
                    src={blog.img}
                    alt={blog.title}
                    className="h-56 w-full object-cover"
                  />
                  <div className="p-5">
                    <h3 className="font-semibold text-lg">{blog.title}</h3>
                    <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                      {blog.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* ================= FEATURED BLOG ================= */}
            <div
              ref={(el) => (revealRefs.current[6] = el)}
              className={`bg-white rounded-lg overflow-hidden shadow ${revealClass}`}
            >
              <img
                src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80"
                alt="featured"
                className="h-80 w-full object-cover"
              />
              <div className="p-6">
                <span className="text-xs text-lime-600 font-semibold">
                  FEATURED STORY • NATURE & TRAVEL
                </span>
                <h2 className="text-2xl font-bold mt-2">
                  Exploring Nature: Journeys That Refresh the Soul
                </h2>
                <p className="text-sm text-gray-600 mt-4 leading-relaxed">
                  Discover how mountains, forests, and open landscapes help travelers
                  reconnect with themselves and experience the beauty of mindful travel.
                </p>
              </div>
            </div>

            {/* ================= EXTRA GRID ================= */}
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Backpacking Across Asia",
                  img: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=600&q=80",
                },
                {
                  title: "Hidden Beaches Worldwide",
                  img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
                },
                {
                  title: "Train Journeys Better Than Flights",
                  img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-52 w-full object-cover"
                  />
                  <div className="p-5">
                    <h3 className="font-semibold">{item.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= SIDEBAR ================= */}
          <aside className="space-y-10">
            <div
              ref={(el) => (revealRefs.current[10] = el)}
              className={`bg-white p-6 rounded-lg shadow ${revealClass}`}
            >
              <h3 className="font-bold text-lg mb-4">Popular Reads</h3>

              {[
                {
                  title: "Why Solo Travel Builds Confidence",
                  img: "https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=200&q=80",
                },
                {
                  title: "Luxury Travel on a Smart Budget",
                  img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=200&q=80",
                },
                {
                  title: "Best Honeymoon Destinations",
                  img: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=200&q=80",
                },
                {
                  title: "Family Trips Everyone Loves",
                  img: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=200&q=80",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-4 mb-4 hover:bg-gray-50 p-2 rounded cursor-pointer"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <p className="text-sm font-medium">{item.title}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </PageTransition>
    </div>
  );
}

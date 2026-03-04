import aboutImg from "../../assets/images/trips/travel-022.jpg";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* HERO */}
      <section className="flex h-[40vh] items-center justify-center bg-[#0b2545] p-5 text-center text-white">
        <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-5 duration-1000">
          <h1 className="mb-4 text-5xl font-black leading-tight tracking-tight md:text-3xl">About TripSoul</h1>
          <p className="text-xl leading-relaxed opacity-90 md:text-lg">
            Travel is not just about destinations — it’s about experiences,
            emotions, and memories that stay forever.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-6xl py-20 px-5 text-left">
        <div className="grid grid-cols-2 gap-16 items-center md:grid-cols-1 md:gap-10">
          <div className="about-content">
            <h2 className="mb-6 text-3xl font-bold text-[#1a1a1a]">Who We Are</h2>
            <p className="mb-4 text-lg leading-relaxed text-gray-600">
              TripSoul is a curated travel planning organization focused on
              delivering seamless, meaningful, and personalized travel
              experiences across India and international destinations.
            </p>
            <p className="mb-4 text-lg leading-relaxed text-gray-600">
              We combine local expertise, trusted partners, and smart planning
              to make every journey stress-free and unforgettable.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
            <img src={aboutImg} alt="About TripSoul" className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#f8f9fa] py-20 px-5 text-center">
        <h2 className="text-3xl font-bold text-[#1a1a1a]">What Makes Us Different</h2>

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-4 gap-8 md:grid-cols-2 sm:grid-cols-1">
          <div className="rounded-xl bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
            <i className="fa-solid fa-map-location-dot mb-4 text-4xl text-[#008cff]"></i>
            <h4 className="mb-3 text-xl font-bold text-[#222]">Handpicked Experiences</h4>
            <p className="text-sm leading-relaxed text-gray-500">
              Carefully designed itineraries based on real travel insights —
              not generic plans.
            </p>
          </div>

          <div className="rounded-xl bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
            <i className="fa-solid fa-headset mb-4 text-4xl text-[#008cff]"></i>
            <h4 className="mb-3 text-xl font-bold text-[#222]">24/7 Support</h4>
            <p className="text-sm leading-relaxed text-gray-500">
              From booking to return, our team stays with you throughout the
              journey.
            </p>
          </div>

          <div className="rounded-xl bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
            <i className="fa-solid fa-wallet mb-4 text-4xl text-[#008cff]"></i>
            <h4 className="mb-3 text-xl font-bold text-[#222]">Transparent Pricing</h4>
            <p className="text-sm leading-relaxed text-gray-500">
              No hidden charges. Clear pricing with the best value for money.
            </p>
          </div>

          <div className="rounded-xl bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
            <i className="fa-solid fa-heart mb-4 text-4xl text-[#008cff]"></i>
            <h4 className="mb-3 text-xl font-bold text-[#222]">Customer First</h4>
            <p className="text-sm leading-relaxed text-gray-500">
              Your comfort, safety, and happiness are our top priorities.
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="grid grid-cols-4 gap-8 bg-[#008cff] py-16 text-center text-white md:grid-cols-2">
        <div className="stat">
          <h3 className="mb-2 text-5xl font-black md:text-4xl">50K+</h3>
          <p className="text-sm font-bold uppercase tracking-widest opacity-80">Happy Travelers</p>
        </div>
        <div className="stat">
          <h3 className="mb-2 text-5xl font-black md:text-4xl">120+</h3>
          <p className="text-sm font-bold uppercase tracking-widest opacity-80">Destinations</p>
        </div>
        <div className="stat">
          <h3 className="mb-2 text-5xl font-black md:text-4xl">8+</h3>
          <p className="text-sm font-bold uppercase tracking-widest opacity-80">Years Experience</p>
        </div>
        <div className="stat">
          <h3 className="mb-2 text-5xl font-black md:text-4xl">4.8★</h3>
          <p className="text-sm font-bold uppercase tracking-widest opacity-80">Average Rating</p>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;

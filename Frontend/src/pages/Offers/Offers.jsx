import React from "react";


const offersData = [
  {
    title: "Summer Escape Sale",
    discount: "Up to 30% OFF",
    desc: "Book summer trips early and save big on international packages including Europe, Bali and Thailand.",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
    tag: "Limited Time",
    valid: "Valid till 30 Sept",
  },
  {
    title: "Honeymoon Special",
    discount: "Flat ₹25,000 OFF",
    desc: "Exclusive honeymoon deals on Maldives, Bali & Santorini with luxury stays and romantic experiences.",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80",
    tag: "Romantic",
    valid: "Couples only",
  },
  {
    title: "Early Bird Europe",
    discount: "Save ₹40,000",
    desc: "Early bookings for Europe tours including Paris, Switzerland and Italy get massive discounts.",
    img: "https://images.unsplash.com/photo-1499856871940-a09627c6dcf6?w=1200&q=80",
    tag: "Popular",
    valid: "Limited seats",
  },
  {
    title: "Family Holiday Deals",
    discount: "Kids Travel Free",
    desc: "Special family-friendly packages across India & Asia with kid-friendly hotels and activities.",
    img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&q=80",
    tag: "Family",
    valid: "Selected packages",
  },
];

const Offers = () => {
  return (
    <div className="min-h-screen bg-[#f8f9fa] py-12 px-4 md:py-20 md:px-8">
      {/* ===== HEADER ===== */}
      <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
        <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-blue-600">Don't Miss Out</span>
        <h1 className="mb-4 font-serif text-3xl font-bold text-slate-900 md:text-5xl">Exclusive Travel Offers</h1>
        <p className="text-sm md:text-base leading-relaxed text-slate-500">
          Handpicked deals to make your journeys unforgettable. Save big on your next adventure with our limited-time packages.
        </p>
      </div>

      {/* ===== OFFERS LIST ===== */}
      <div className="mx-auto max-w-6xl space-y-8 md:space-y-10">
        {offersData.map((offer, i) => (
          <div
            className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg shadow-slate-200/50 transition-all hover:-translate-y-1 hover:shadow-xl md:flex-row md:items-stretch"
            key={i}
          >
            {/* IMAGE */}
            <div className="relative h-56 w-full overflow-hidden md:h-auto md:w-[350px] lg:w-[400px]">
              <img
                src={offer.img}
                alt={offer.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-600 backdrop-blur-md">
                {offer.tag}
              </div>
            </div>

            {/* CONTENT */}
            <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-serif text-xl font-bold text-slate-900 md:text-2xl">{offer.title}</h3>
                  <div className="md:hidden rounded-lg bg-green-50 px-2 py-1 text-xs font-bold text-green-700">
                    {offer.discount}
                  </div>
                </div>
                <p className="mb-6 text-sm leading-relaxed text-slate-600 md:text-base">{offer.desc}</p>

                <div className="mb-6 flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-wide text-slate-500 md:text-sm">
                  <span className="flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1">
                    <i className="fa-regular fa-clock text-blue-600"></i> {offer.valid}
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1">
                    <i className="fa-solid fa-tag text-blue-600"></i> {offer.discount}
                  </span>
                </div>
              </div>

              {/* ACTION AREA - Desktop only separator */}
              <div className="mt-auto border-t border-gray-100 pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="hidden md:block">
                  <div className="text-xs font-bold text-slate-400 uppercase">Discount</div>
                  <div className="text-2xl font-bold text-blue-600">{offer.discount}</div>
                </div>
                <button className="rounded-xl bg-slate-900 px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-blue-600 hover:shadow-blue-200 active:scale-95 sm:w-auto w-full">
                  View Deal Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Offers;

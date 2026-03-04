// src/pages/Experience/Experiences.jsx

const experiences = [
  {
    name: "Beach & Island Life",
    rating: 5,
    text:
      "Relax on pristine beaches, water sports, sunset cruises and island hopping.",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Adventure & Thrill",
    rating: 4,
    text:
      "Trekking, rafting, paragliding and thrilling outdoor experiences.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Culture & Heritage",
    rating: 4,
    text:
      "Temples, forts and local traditions that tell timeless stories.",
    img: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    name: "Nature & Wildlife",
    rating: 5,
    text:
      "Waterfalls, forests, scenic viewpoints and wildlife encounters.",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const Experiences = () => {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#f9fafb] p-20 md:flex-col md:p-5 md:py-20">
      {/* LEFT */}
      <div className="z-10 w-1/2 pr-10 md:mb-10 md:w-full md:pr-0 md:text-center">
        <h1 className="mb-6 text-6xl font-black leading-tight text-[#1a1a1a] md:text-4xl">
          Travel <br /> Experiences
        </h1>

        <p className="mb-8 max-w-md text-lg leading-relaxed text-gray-600 md:mx-auto">
          Carefully curated experiences that go beyond destinations and turn
          journeys into lifelong memories.
        </p>

        <button className="rounded-full bg-[#008cff] px-8 py-3 font-bold text-white shadow-lg transition-transform hover:-translate-y-1">
          Explore Now
        </button>
      </div>

      {/* RIGHT */}
      <div className="grid w-1/2 grid-cols-2 gap-6 md:w-full">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className={`group relative h-[280px] cursor-pointer overflow-hidden rounded-2xl shadow-lg transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${index % 2 === 0 ? "translate-y-8 md:translate-y-0" : ""
              }`}
          >
            <img
              src={exp.img}
              alt={exp.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 text-white opacity-90 transition-opacity duration-300">
              <h3 className="mb-2 text-2xl font-bold">{exp.name}</h3>

              <div className="mb-3 text-sm tracking-widest text-yellow-400">
                {"★".repeat(exp.rating)}
                {"☆".repeat(5 - exp.rating)}
              </div>

              <p className="text-sm font-medium italic opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 translate-y-4">
                “{exp.text}”
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experiences;

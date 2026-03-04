import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  Globe,
  ArrowRight,
  Briefcase,
  Users,
  Target,
  Sparkles,
} from "lucide-react";

/* ================= ANIMATIONS ================= */

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/* ================= DATA ================= */

const values = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "To help travelers explore destinations thoughtfully and meaningfully, creating journeys that leave a lasting impact.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Sparkles,
    title: "Our Focus",
    desc: "Nature-driven, slow, and culturally respectful travel experiences designed for long-term value.",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Users,
    title: "Our Culture",
    desc: "A small, focused team that values ownership, transparency, learning, and mutual respect.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
  },
];

/* ================= COMPONENT ================= */

export default function Careers() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 overflow-x-hidden">

      {/* ================= HERO ================= */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-24 left-20 w-96 h-96 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="absolute bottom-24 right-20 w-[480px] h-[480px] rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-sm font-medium"
            >
              <Briefcase className="w-4 h-4" />
              Careers at Trip-Soul
            </motion.span>

            <motion.h1
              variants={fadeInUp}
              className="mt-8 text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            >
              Build the Future of{" "}
              <span className="text-sky-400">Meaningful Travel</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mt-6 max-w-xl text-lg text-slate-300"
            >
              Trip-Soul is an early-stage travel company focused on authentic,
              thoughtful, and human-centered journeys.
            </motion.p>

            <motion.p variants={fadeInUp} className="mt-4 text-slate-400">
              We currently have no open roles, but we love connecting with
              like-minded people.
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-10 flex gap-4">
              <button
                onClick={() => navigate("/about")}
                className="bg-sky-500 hover:bg-sky-600 text-slate-900 px-8 py-4 rounded-md font-semibold flex items-center gap-2"
              >
                Learn About Us
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate("/contact")}
                className="border border-sky-500 text-sky-400 px-8 py-4 rounded-md font-semibold hover:bg-slate-800"
              >
                Get in Touch
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="rounded-3xl overflow-hidden border border-slate-700 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1100&q=80"
                className="w-full h-[520px] object-cover"
                alt="Trip-Soul team"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={scaleIn}
              className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden"
            >
              <img src={v.image} className="h-48 w-full object-cover" />
              <div className="p-6">
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center mb-4">
                  <v.icon className="w-6 h-6 text-sky-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">{v.title}</h3>
                <p className="mt-3 text-slate-400">{v.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CURRENT OPPORTUNITIES ================= */}
      <section className="py-28 bg-slate-950">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white">
            Current Opportunities
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            We are not hiring at the moment. Future openings will be listed here
            as Trip-Soul grows.
          </p>

          <div className="mt-12 border border-dashed border-slate-700 rounded-2xl py-14 bg-slate-900">
            <Briefcase className="w-10 h-10 mx-auto text-slate-500 mb-4" />
            <p className="text-slate-400 font-medium">
              No open positions available
            </p>
          </div>
        </div>
      </section>

      {/* ================= TALENT POOL ================= */}
      <section className="py-28">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white">
              Stay Connected With Us
            </h2>
            <p className="mt-6 text-slate-400 text-lg">
              Interested in future opportunities? Let’s stay in touch.
            </p>

            <div className="mt-10 space-y-4">
              <Info icon={Mail} label="Email" value="careers@tripsoul.com" />
              <Info icon={Globe} label="Work Model" value="Remote-friendly" />
              <Info icon={MapPin} label="Headquarters" value="India" />
            </div>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-white mb-6">
              Join Our Talent Community
            </h3>

            <input className="form-input" placeholder="Full Name" />
            <input className="form-input mt-4" placeholder="Email Address" />
            <input className="form-input mt-4" placeholder="Area of Interest" />

            <button
              onClick={() => navigate("/contact")}
              className="mt-6 w-full bg-sky-500 hover:bg-sky-600 text-slate-900 py-3 rounded-md font-semibold"
            >
              Submit Details
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ================= INFO ROW ================= */
function Info({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-4 bg-slate-800 border border-slate-700 rounded-xl p-4">
      <Icon className="w-5 h-5 text-sky-400" />
      <div>
        <p className="text-sm text-slate-400">{label}</p>
        <p className="text-white font-medium">{value}</p>
      </div>
    </div>
  );
}

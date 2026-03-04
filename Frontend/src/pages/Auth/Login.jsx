import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { loginUser, registerUser } from "../../services/api"; // Import API functions
import { modalVariant, fadeIn } from "../../utils/animations";

const Login = ({ onClose, onLoginSuccess }) => {
  const [showRegister, setShowRegister] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  /* ESC CLOSE */
  useEffect(() => {
    const escClose = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", escClose);
    return () => window.removeEventListener("keydown", escClose);
  }, [onClose]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); // Clear error on type
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      let data;
      if (showRegister) {
        // Register Logic
        const res = await registerUser({
          name: formData.name,
          email: formData.email,
          password: formData.password
        });
        data = res; // Assuming response structure is similar
      } else {
        // Login Logic
        const res = await loginUser({
          email: formData.email,
          password: formData.password
        });
        data = res;
      }

      // The backend returns { status: 'success', token, data: { user: ... } }
      // We need to handle potential differences in response structure if any
      const user = data.data?.user || data.user;

      if (user) {
        // Save to local storage
        localStorage.setItem("user", JSON.stringify(user));

        // Calls parent handler to update Navbar state
        if (onLoginSuccess) onLoginSuccess(user);

        onClose();
      } else {
        throw new Error("Invalid response from server");
      }

    } catch (err) {
      console.error("Auth Error:", err);
      // Extract error message from backend response if available
      const msg = err.response?.data?.message || err.message || "Authentication failed";
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };



  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <motion.div
        variants={modalVariant}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative grid w-full max-w-[400px] grid-cols-1 overflow-hidden rounded-[24px] bg-white shadow-2xl md:max-w-[900px] md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* CLOSE BTN */}
        <button
          className="absolute right-4 top-4 z-50 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-100/80 text-slate-500 backdrop-blur-sm transition-colors hover:bg-slate-200 hover:text-slate-900"
          onClick={onClose}
        >
          <i className="fa-solid fa-xmark"></i>
        </button>

        {/* LEFT SIDE - IMAGE (Hidden on mobile, Visible on desktop) */}
        <div className="relative hidden h-full w-full flex-col justify-end bg-blue-600 p-10 text-white md:flex bg-[url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
          <div className="relative z-10">
            <h2 className="mb-2 font-serif text-3xl font-bold leading-tight">Begin your journey to the extraordinary.</h2>
            <p className="text-slate-200 opacity-90">Unlock exclusive deals and curated experiences.</p>
          </div>
        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="flex flex-col justify-center p-8 md:p-12">
          <div className="mb-8 text-center md:text-left">
            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-2 md:text-3xl">
              {showRegister ? "Create Account" : "Welcome Back"}
            </h2>
            <p className="text-slate-500 text-sm md:text-base">
              {showRegister ? "Join 50,000+ travelers today." : "Please enter your details."}
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-500 border border-red-100 flex items-center gap-2">
              <i className="fa-solid fa-circle-exclamation"></i>
              {error}
            </div>
          )}

          <form className="flex flex-col gap-4 md:gap-5" onSubmit={handleSubmit}>
            {showRegister && (
              <div className="relative">
                <i className="fa-regular fa-user absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 font-medium text-slate-900 outline-none focus:border-blue-500 focus:bg-white transition-all text-sm md:text-base"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="relative">
              <i className="fa-regular fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 font-medium text-slate-900 outline-none focus:border-blue-500 focus:bg-white transition-all text-sm md:text-base"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="relative">
              <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 font-medium text-slate-900 outline-none focus:border-blue-500 focus:bg-white transition-all text-sm md:text-base"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 flex items-center justify-center gap-2 w-full rounded-xl bg-slate-900 py-3.5 text-sm md:text-base font-bold text-white shadow-lg shadow-slate-200 transition-all hover:-translate-y-1 hover:bg-blue-600 hover:shadow-blue-200 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-plane-departure"></i>}
              {isSubmitting ? " Processing..." : (showRegister ? "Start Journey" : "Login")}
            </button>
          </form>

          <div className="mt-8 text-center text-sm font-medium text-slate-500">
            {showRegister ? "Already member?" : "New to TripSoul?"}
            <span
              className="cursor-pointer ml-1 text-blue-600 hover:text-blue-700 hover:underline"
              onClick={() => setShowRegister(!showRegister)}
            >
              {showRegister ? "Login here" : "Create Account"}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};


export default Login;

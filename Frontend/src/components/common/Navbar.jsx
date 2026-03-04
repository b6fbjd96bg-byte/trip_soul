import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Login from "../../pages/Auth/Login";

/* ===================== DATA ===================== */

const destinations = [
  "Goa",
  "Maldives",
  "Thailand",
  "Dubai",
  "Kashmir",
  "Kerala",
  "Bali",
  "Paris",
];

/* ===================== NAVBAR ===================== */

const Navbar = () => {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [showDestinations, setShowDestinations] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  /* 🔐 AUTH */
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);

  /* PROFILE DROPDOWN */
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  /* ================= SCROLL EFFECT ================= */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ================= LOAD USER ON REFRESH ================= */
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  /* ================= CLOSE PROFILE ON OUTSIDE CLICK ================= */
  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ================= LOCK BODY SCROLL WHEN LOGIN OPEN ================= */
  useEffect(() => {
    document.body.style.overflow = showLogin ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showLogin]);

  /* ================= HANDLERS ================= */

  const handleDestinationClick = (name) => {
    navigate(`/destination/${name.toLowerCase()}`);
    setShowDestinations(false);
    setMenuOpen(false);
  };

  const scrollToHome = (section) => {
    setMenuOpen(false);

    if (window.location.pathname === "/") {
      const el = document.getElementById(section);
      if (!el) return;

      const y =
        el.getBoundingClientRect().top +
        window.pageYOffset -
        110;

      window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      navigate(`/#${section}`);
    }
  };

  const goToOffers = () => {
    setMenuOpen(false);
    navigate("/offers");
  };

  const handleSignOut = () => {
    localStorage.removeItem("user");
    setUser(null);
    setProfileOpen(false);
  };

  /* ================= JSX ================= */

  return (
    <>
      {/* TOP BAR */}
      <div className="hidden items-center justify-between bg-slate-900 px-10 py-2.5 text-xs font-medium text-slate-300 md:flex">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <i className="fa-solid fa-phone text-blue-500"></i> +91 98765 43210
          </span>
          <span className="flex items-center gap-2">
            <i className="fa-solid fa-envelope text-blue-500"></i> hello@tripsoul.org
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="cursor-pointer hover:text-white">Support</span>
          <span className="cursor-pointer hover:text-white">Partners</span>
          <div className="flex items-center gap-3 border-l border-slate-700 pl-4">
            <i className="fa-brands fa-instagram cursor-pointer hover:text-white"></i>
            <i className="fa-brands fa-facebook cursor-pointer hover:text-white"></i>
            <i className="fa-brands fa-twitter cursor-pointer hover:text-white"></i>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 left-0 right-0 z-[1000] flex items-center justify-between border-b border-gray-100 bg-white/80 px-6 py-4 backdrop-blur-md transition-all duration-300 md:px-10 ${
          isScrolled ? "shadow-sm" : ""
        }`}
      >
        {/* LEFT */}
        <div className="flex items-center">
          <div
            className="cursor-pointer font-serif text-2xl font-bold tracking-tight text-slate-900"
            onClick={() => navigate("/")}
          >
            Trip<span className="text-blue-600">Soul</span>
          </div>
        </div>

        {/* CENTER */}
        <nav
          className={`absolute left-0 top-full w-full flex-col gap-1 bg-white p-4 shadow-xl transition-all duration-300 md:static md:w-auto md:flex-row md:items-center md:gap-8 md:bg-transparent md:p-0 md:shadow-none ${
            menuOpen ? "flex border-t border-slate-100" : "hidden md:flex"
          }`}
        >
          {/* Destinations */}
          <div
            className="group relative flex cursor-pointer items-center justify-between rounded-lg p-2 hover:bg-slate-50 md:p-0 md:hover:bg-transparent"
            onMouseEnter={() => !menuOpen && setShowDestinations(true)}
            onMouseLeave={() => setShowDestinations(false)}
            onClick={() => menuOpen && setShowDestinations(!showDestinations)}
          >
            <span className="font-medium text-slate-600 hover:text-blue-600">
              Destinations
            </span>

            {showDestinations && (
              <div className="relative mt-2 grid w-full grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 md:absolute md:left-0 md:top-[30px] md:mt-0 md:w-[360px] md:bg-white md:shadow-xl md:border md:border-slate-100">
                {destinations.map((d) => (
                  <div
                    key={d}
                    className="cursor-pointer rounded-lg p-2 text-sm font-medium text-slate-600 hover:bg-white hover:text-blue-600 hover:shadow-sm md:hover:bg-slate-50"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDestinationClick(d);
                    }}
                  >
                    {d}
                  </div>
                ))}
              </div>
            )}
          </div>

          <span
            className="cursor-pointer rounded-lg p-2 font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 md:p-0 md:hover:bg-transparent"
            onClick={() => scrollToHome("europe")}
          >
            Europe
          </span>

          <span
            className="cursor-pointer rounded-lg p-2 font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 md:p-0 md:hover:bg-transparent"
            onClick={() => scrollToHome("india")}
          >
            India
          </span>

          {/* Flights */}
          <span
            className="cursor-pointer rounded-lg p-2 font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 md:p-0 md:hover:bg-transparent"
            onClick={() => {
              setMenuOpen(false);
              navigate("/flights");
            }}
          >
            Flights
          </span>

          {/* Hotels */}
          <span
            className="cursor-pointer rounded-lg p-2 font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 md:p-0 md:hover:bg-transparent"
            onClick={() => {
              setMenuOpen(false);
              navigate("/hotels");
            }}
          >
            Hotels
          </span>
        </nav>

        {/* RIGHT */}
        <div className="flex items-center gap-[25px]">
          <span
            className="hidden cursor-pointer rounded-full bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 transition-colors hover:bg-blue-100 md:block"
            onClick={goToOffers}
          >
            ✨ Super Offers
          </span>

          {!user ? (
            <button
              className="hidden cursor-pointer items-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-blue-600 hover:shadow-md md:flex"
              onClick={() => setShowLogin(true)}
            >
              <i className="fa-solid fa-plane-departure text-blue-300"></i>
              Login
            </button>
          ) : (
            <div className="relative" ref={profileRef}>
              <div
                className="flex cursor-pointer items-center gap-2 rounded-full border border-gray-200 bg-white py-1.5 pl-2 pr-4 shadow-sm transition-all hover:bg-gray-50 hover:shadow-md"
                onClick={() => setProfileOpen((p) => !p)}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-semibold text-slate-700">
                  {user.name}
                </span>
                <i className="fa-solid fa-angle-down text-xs text-slate-400"></i>
              </div>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 z-[999] w-[200px] rounded-xl bg-white p-2 shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-gray-100">
                  <div className="px-4 py-3 border-b border-gray-100 mb-1">
                    <strong className="block text-[#222] text-base">
                      {user.name}
                    </strong>
                    <span className="text-xs text-gray-500 capitalize">
                      {user.role || "User"}
                    </span>
                  </div>

                  {user.role === "admin" && (
                    <div
                      className="cursor-pointer rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
                      onClick={() => {
                        navigate("/admin");
                        setProfileOpen(false);
                      }}
                    >
                      <i className="fa-solid fa-gauge-high mr-2 text-primary"></i>
                      Admin Panel
                    </div>
                  )}

                  <div
                    className="cursor-pointer rounded-lg px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
                    onClick={handleSignOut}
                  >
                    <i className="fa-solid fa-right-from-bracket mr-2"></i>
                    Sign Out
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MOBILE MENU */}
          <button
            className="block cursor-pointer border-none bg-transparent text-2xl text-[#222] md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
          </button>
        </div>
      </header>

      {/* LOGIN MODAL */}
      {showLogin && (
        <Login
          onClose={() => setShowLogin(false)}
          onLoginSuccess={(loggedUser) => {
            setUser(loggedUser);
            setShowLogin(false);
          }}
        />
      )}
    </>
  );
};

export default Navbar;
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-900 px-5 py-12 text-slate-300 border-t border-slate-800 md:px-20 md:py-[60px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-[30px] sm:gap-10 md:grid-cols-2 lg:grid-cols-4">
        {/* LANGUAGE & CURRENCY */}
        <div>
          <h4 className="mb-4 font-serif text-[16px] font-bold text-white">
            Language
          </h4>
          <select className="mb-4 w-full cursor-pointer rounded-lg border border-slate-700 bg-slate-800 p-2.5 text-sm text-slate-200 focus:border-blue-500 focus:outline-none">
            <option>English (United States)</option>
          </select>

          <h4 className="mb-4 font-serif text-[16px] font-bold text-white">
            Currency
          </h4>
          <select className="mb-4 w-full cursor-pointer rounded-lg border border-slate-700 bg-slate-800 p-2.5 text-sm text-slate-200 focus:border-blue-500 focus:outline-none">
            <option>Indian Rupee (₹)</option>
          </select>
        </div>

        {/* SUPPORT */}
        <div>
          <h4 className="mb-4 font-serif text-[16px] font-bold text-white">
            Support
          </h4>
          <Link
            to="/contact"
            className="mb-2 block text-sm text-slate-400 transition-colors hover:text-white"
          >
            Contact
          </Link>
          <Link
            to="/privacy-policy"
            className="mb-2 block text-sm text-slate-400 transition-colors hover:text-white"
          >
            Privacy Policy
          </Link>

          <Link
            to="/offers"
            className="mb-2 block text-sm text-slate-400 transition-colors hover:text-white"
          >
            Offers
          </Link>
        </div>

        {/* COMPANY */}
        <div>
          <h4 className="mb-4 font-serif text-[16px] font-bold text-white">
            Company
          </h4>
          <Link
            to="/about"
            className="mb-2 block text-sm text-slate-400 transition-colors hover:text-white"
          >
            About Us
          </Link>
           <Link
            to="/careers"
            className="mb-2 block text-sm text-slate-400 transition-colors hover:text-white"
          >
            Careers
          </Link>
          <Link
            to="/blog"
            className="mb-2 block text-sm text-slate-400 transition-colors hover:text-white"
          >
            Blog
          </Link>
          <Link
            to="experiences"
            className="mb-2 block text-sm text-slate-400 transition-colors hover:text-white"
          >
            Reviews
          </Link>
        </div>

        {/* EXPERIENCES */}
        <div className="flex flex-col">
          <h4 className="mb-4 font-serif text-[16px] font-bold text-white">
            Experiences
          </h4>
          <span className="mb-2 cursor-pointer text-sm text-slate-400 transition-colors hover:text-white">
            Adventure Trips
          </span>
          <span className="mb-2 cursor-pointer text-sm text-slate-400 transition-colors hover:text-white">
            Honeymoon Escapes
          </span>
          <span className="mb-2 cursor-pointer text-sm text-slate-400 transition-colors hover:text-white">
            Luxury Tours
          </span>
          <span className="mb-2 cursor-pointer text-sm text-slate-400 transition-colors hover:text-white">
            Weekend Getaways
          </span>
        </div>
      </div>

      <div className="mt-10 border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
        © 2008 – 2026 TripSoul. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

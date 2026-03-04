import { useState } from "react";
import { FaGoogle, FaFacebookF, FaInstagram } from "react-icons/fa";

const Register = ({ onSignupSuccess }) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSignupSuccess?.({
      email: formData.email,
      password: formData.password,
    });
  };

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-[#222]">Create Account</h2>
      <p className="mb-6 text-gray-500">
        Sign up to plan your next adventure
      </p>

      {/* ✅ SOCIAL ICONS ONLY IN SIGNUP */}
      <div className="flex justify-center gap-4 mb-6">
        <button className="h-10 w-10 flex items-center justify-center rounded-full border border-gray-200 text-lg transition-all hover:-translate-y-0.5 text-red-500 hover:bg-red-50 hover:border-red-200"><FaGoogle /></button>
        <button className="h-10 w-10 flex items-center justify-center rounded-full border border-gray-200 text-lg transition-all hover:-translate-y-0.5 text-blue-600 hover:bg-blue-50 hover:border-blue-200"><FaFacebookF /></button>
        <button className="h-10 w-10 flex items-center justify-center rounded-full border border-gray-200 text-lg transition-all hover:-translate-y-0.5 text-pink-600 hover:bg-pink-50 hover:border-pink-200"><FaInstagram /></button>
      </div>

      <div className="relative mb-6 text-center text-sm text-gray-400 before:absolute before:left-0 before:top-1/2 before:h-px before:w-full before:bg-gray-200 before:content-['']">
        <span className="relative bg-white px-2 z-10">or</span>
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <input
          className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-sm outline-none transition-all focus:border-[#008cff] focus:bg-white"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />
        <input
          className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-sm outline-none transition-all focus:border-[#008cff] focus:bg-white"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-sm outline-none transition-all focus:border-[#008cff] focus:bg-white"
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button className="mt-2 w-full rounded-xl bg-gradient-to-r from-[#5ba6f0] to-[#0077ff] py-3.5 font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:shadow-xl">Sign Up</button>
      </form>
    </div>
  );
};

export default Register;

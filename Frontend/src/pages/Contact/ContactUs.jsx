import { useState } from "react";
import { createBooking } from "../../services/api";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await createBooking({
        tripTitle: "Contact Us Inquiry",
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        type: "contact", // You can filter by this type in backend
        tripId: "contact-form",
        travelers: 1,
        totalPrice: 0,
        travelDate: new Date()
      });
      setSubmitted(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: ""
      });
    } catch (error) {
      console.error("Contact form failed", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center bg-slate-50 p-5 pt-20 pb-10 md:pt-28 md:pb-20">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 h-[40vh] w-full bg-slate-900"></div>

      <div className="relative z-10 flex w-full max-w-6xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl md:flex-row">

        {/* LEFT - INFO */}
        <div className="relative flex w-full flex-col justify-between bg-blue-600 p-8 text-white bg-[url('https://images.unsplash.com/photo-1530789253388-582c481c54b0?q=80&w=600')] bg-cover bg-center md:w-2/5 md:p-12">
          <div className="absolute inset-0 bg-blue-600/90 mix-blend-multiply"></div>

          <div className="relative z-10">
            <h1 className="mb-2 font-serif text-4xl font-bold leading-tight">
              Let's Plan Your <br /> Next Getaway
            </h1>
            <p className="font-medium text-blue-100 opacity-90">
              We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className="relative z-10 space-y-6 mt-12 md:mt-8">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <i className="fa-solid fa-phone text-sm"></i>
              </div>
              <div>
                <h6 className="font-bold text-white">Call Us</h6>
                <p className="text-sm text-blue-100">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <i className="fa-solid fa-envelope text-sm"></i>
              </div>
              <div>
                <h6 className="font-bold text-white">Email Us</h6>
                <p className="text-sm text-blue-100">hello@tripsoul.org</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <i className="fa-solid fa-location-dot text-sm"></i>
              </div>
              <div>
                <h6 className="font-bold text-white">Visit Headquarters</h6>
                <p className="text-sm text-blue-100">123 Travel Tower, Bengaluru, KA</p>
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-4 pt-6">
              <i className="fa-brands fa-instagram h-10 w-10 flex items-center justify-center rounded-full border border-white/30 hover:bg-white hover:text-blue-600 cursor-pointer transition-all"></i>
              <i className="fa-brands fa-twitter h-10 w-10 flex items-center justify-center rounded-full border border-white/30 hover:bg-white hover:text-blue-600 cursor-pointer transition-all"></i>
              <i className="fa-brands fa-facebook-f h-10 w-10 flex items-center justify-center rounded-full border border-white/30 hover:bg-white hover:text-blue-600 cursor-pointer transition-all"></i>
            </div>
          </div>
        </div>

        {/* RIGHT - FORM */}
        <div className="w-full bg-white p-8 md:w-3/5 md:p-14">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <h2 className="mb-2 font-serif text-3xl font-bold text-slate-900">Send us a Message</h2>
              <div className="grid grid-cols-2 gap-5 md:grid-cols-1">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="John"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-medium text-slate-900 outline-none focus:border-blue-500 focus:bg-white transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Doe"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-medium text-slate-900 outline-none focus:border-blue-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-slate-700">Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-medium text-slate-900 outline-none focus:border-blue-500 focus:bg-white transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-slate-700">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 90000 00000"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-medium text-slate-900 outline-none focus:border-blue-500 focus:bg-white transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-slate-700">Message</label>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Tell us about your travel plans..."
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-medium text-slate-900 outline-none focus:border-blue-500 focus:bg-white transition-all"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 flex items-center justify-center gap-2 w-full rounded-xl bg-slate-900 py-4 font-bold text-white shadow-lg transition-all hover:bg-blue-600 hover:-translate-y-1 hover:shadow-blue-200 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-paper-plane"></i>}
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-center py-10">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-4xl text-green-500">
                <i className="fa-solid fa-check"></i>
              </div>
              <h2 className="mb-2 font-serif text-3xl font-bold text-slate-900">Message Sent!</h2>
              <p className="max-w-md text-slate-500">
                Thank you for reaching out. Our team has received your message and will get back to you shortly.
              </p>
              <button
                className="mt-8 rounded-full border border-slate-200 px-8 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                onClick={() => setSubmitted(false)}
              >
                Send Another
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default Contact;

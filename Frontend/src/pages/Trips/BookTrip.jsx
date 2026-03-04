import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";


import { createBooking } from "../../services/api";

const BookTrip = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const trip = state?.trip;

  /* ---------------- AUTH CHECK ---------------- */
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      alert("You need to login to book a trip.");
      navigate("/");
    }
  }, [navigate]);

  /* ---------------- STEPS ---------------- */
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* ---------------- STEP 1 : TRAVELLER DETAILS ---------------- */
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");

  /* ---------------- STEP 2 : TRAVEL INFO ---------------- */
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [adminMessage, setAdminMessage] = useState("");

  /* ---------------- GUARD ---------------- */
  if (!trip) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-[#f8f9fa] text-center px-4">
        <h2 className="mb-4 text-2xl font-bold text-gray-800">No trip selected</h2>
        <button className="rounded-xl bg-[#2563eb] px-6 py-3 font-semibold text-white shadow-lg transition-transform hover:-translate-y-1" onClick={() => navigate("/")}>Go Home</button>
      </div>
    );
  }

  /* ---------------- VALIDATIONS ---------------- */
  const isStep1Valid =
    firstName.trim() &&
    lastName.trim() &&
    email.trim() &&
    phone.trim() &&
    address.trim() &&
    city.trim();

  const isStep2Valid =
    travelDate.trim() &&
    Number(travelers) > 0;

  /* ---------------- FINAL CONFIRM ---------------- */
  const handleFinalConfirm = async () => {
    setIsSubmitting(true);
    try {
      const bookingData = {
        tripTitle: trip.title,
        tripId: trip.alias, // Using alias as ID for now
        name: `${firstName} ${lastName}`,
        email,
        phone,
        address,
        city,
        travelDate,
        travelers: Number(travelers),
        totalPrice: ((150000 * travelers) - 50000), // Calculation based on static logic in UI
        message: adminMessage,
        type: "standard"
      };

      await createBooking(bookingData);

      navigate("/", {
        replace: true,
        state: {
          bookingSuccess: true,
          tripTitle: trip.title,
        },
      });
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Failed to create booking. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] px-4 py-8 md:px-8 md:py-16 font-sans">
      {/* ================= HEADER ================= */}
      <div className="mb-10 text-center md:mb-14">
        <h1 className="mb-2 text-2xl md:text-4xl font-bold text-[#1a1a1a] font-serif">Complete Your Booking</h1>
        <p className="text-sm md:text-base text-gray-500">You’re just a few steps away from your dream vacation</p>
      </div>

      {/* ================= STEPPER ================= */}
      <div className="relative mx-auto mb-10 max-w-[800px] md:mb-16">
        <div className="absolute left-[10%] right-[10%] top-[15px] h-[2px] w-[80%] overflow-hidden rounded-[10px] bg-[#e5e7eb] md:top-[18px] md:h-[3px]">
          <div
            className="h-full rounded-[10px] bg-[#2563eb] transition-all duration-500 ease-in-out"
            style={{
              width:
                step === 1
                  ? "0%"
                  : step === 2
                    ? "50%"
                    : "100%",
            }}
          />
        </div>

        <div className="relative z-[2] flex justify-between px-2 md:px-0">
          {[
            { num: 1, label: "Traveller Info" },
            { num: 2, label: "Travel Details" },
            { num: 3, label: "Confirmation" }
          ].map((s) => (
            <div key={s.num} className={`flex flex-col items-center text-center ${step >= s.num ? "text-[#2563eb]" : "text-[#6b7280]"}`}>
              <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors md:h-9 md:w-9 md:text-base ${step >= s.num ? "bg-[#2563eb] text-white shadow-md shadow-blue-200" : "bg-white border border-gray-200 text-[#6b7280]"}`}>
                {s.num}
              </span>
              <p className="mt-2 text-[10px] uppercase font-bold tracking-wide md:text-xs">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-8 lg:grid-cols-[2fr_1fr]">
        {/* ================= LEFT ================= */}
        <div className="flex flex-col gap-6 order-2 lg:order-1">
          {/* ---------- STEP 1 ---------- */}
          {step === 1 && (
            <div className="rounded-[18px] bg-white p-6 shadow-xl shadow-slate-200/50 md:p-9 border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="mb-6 text-xl font-bold text-[#1a1a1a] md:text-[22px]">Traveller Details</h2>

              <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
                <div className="flex-1">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">First Name *</span>
                  <input
                    className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm font-medium outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-100"
                    value={firstName}
                    placeholder="e.g. John"
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>

                <div className="flex-1">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Last Name *</span>
                  <input
                    className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm font-medium outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-100"
                    value={lastName}
                    placeholder="e.g. Doe"
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
              </div>

              <div className="mt-5 mb-5">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Email Address *</span>
                <input
                  className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm font-medium outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-100"
                  value={email}
                  placeholder="john@example.com"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-5">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Phone Number *</span>
                <input
                  className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm font-medium outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-100"
                  value={phone}
                  placeholder="+91 98765 43210"
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
                <div className="flex-1">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Address *</span>
                  <input
                    className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm font-medium outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-100"
                    value={address}
                    placeholder="Your detailed address"
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>

                <div className="flex-1">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">City *</span>
                  <input
                    className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm font-medium outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-100"
                    value={city}
                    placeholder="e.g. Mumbai"
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
              </div>

              <button
                className="mt-8 h-[52px] w-full rounded-xl bg-slate-900 text-[15px] font-bold text-white shadow-lg shadow-slate-300 transform transition-all hover:bg-slate-800 active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:shadow-none"
                disabled={!isStep1Valid}
                onClick={() => setStep(2)}
              >
                Continue to Next Step
              </button>
            </div>
          )}

          {/* ---------- STEP 2 ---------- */}
          {step === 2 && (
            <div className="rounded-[18px] bg-white p-6 shadow-xl shadow-slate-200/50 md:p-9 border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="mb-6 text-xl font-bold text-[#1a1a1a] md:text-[22px]">Travel Information</h2>

              <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
                <div className="flex-1">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Travel Date *</span>
                  <input
                    className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm font-medium outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-100"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                  />
                </div>

                <div className="flex-1">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Number of Travelers *</span>
                  <input
                    className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm font-medium outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-100"
                    type="number"
                    min="1"
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                  />
                </div>
              </div>

              <div className="mt-5 mb-5">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Special Requests / Message
                </span>
                <textarea
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-medium outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-blue-100 resize-none"
                  rows="4"
                  placeholder="Need wheelchair assistance, specific food preference, etc."
                  value={adminMessage}
                  onChange={(e) => setAdminMessage(e.target.value)}
                />
              </div>

              <div className="mt-8 flex gap-4">
                <button
                  className="h-12 flex-1 rounded-xl border border-gray-200 bg-white font-bold text-slate-600 hover:bg-gray-50"
                  onClick={() => setStep(1)}
                >
                  Back
                </button>

                <button
                  className="h-[52px] flex-1 rounded-xl bg-slate-900 text-[15px] font-bold text-white shadow-lg shadow-slate-300 transition-all hover:bg-slate-800 active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:shadow-none"
                  disabled={!isStep2Valid}
                  onClick={() => setStep(3)}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* ---------- STEP 3 ---------- */}
          {step === 3 && (
            <div className="rounded-[18px] bg-white p-6 shadow-xl shadow-slate-200/50 md:p-9 border border-gray-100 text-center animate-in fade-in zoom-in duration-500">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-3xl text-green-500">
                <i className="fa-solid fa-check"></i>
              </div>

              <h2 className="mb-4 text-xl font-bold text-[#1a1a1a] md:text-[22px]">Ready to Confirm?</h2>

              <p className="mb-6 text-[15px] text-slate-500 leading-relaxed">
                Please review your booking details for <strong>{trip.title}</strong> before proceeding.
              </p>

              <div className="mx-auto mb-6 max-w-sm rounded-xl border border-gray-100 bg-gray-50 p-5 text-left text-sm text-slate-600">
                <p className="mb-2 flex justify-between border-b border-gray-200 pb-2">
                  <span className="font-semibold">Travel Date:</span> <span>{travelDate}</span>
                </p>
                <p className="mb-2 flex justify-between border-b border-gray-200 pb-2">
                  <span className="font-semibold">Travelers:</span> <span>{travelers} Person(s)</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-semibold">Contact:</span> <span>{phone}</span>
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  className="h-12 flex-1 rounded-xl border border-gray-200 bg-white font-bold text-slate-600 hover:bg-gray-50"
                  onClick={() => setStep(2)}
                >
                  Modify
                </button>
                <button
                  className="h-[52px] flex-[2] rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-[15px] font-bold text-white shadow-xl shadow-blue-200 transition-all hover:scale-[1.02] active:scale-95"
                  disabled={isSubmitting}
                  onClick={handleFinalConfirm}
                >
                  {isSubmitting ? "Processing..." : "Confirm & Pay"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ================= RIGHT (SUMMARY CARD) ================= */}
        <div className="relative order-1 lg:order-2">
          <div className="sticky top-24">
            <div className="rounded-[18px] bg-white p-6 shadow-xl shadow-slate-200/50 border border-gray-100">
              <h3 className="mb-5 text-lg font-bold uppercase tracking-wider text-slate-400 text-xs">Booking Summary</h3>

              <div className="mb-5 flex gap-4">
                <img src={trip.img} alt={trip.title} className="h-20 w-20 rounded-xl object-cover shadow-sm" />
                <div>
                  <h4 className="font-bold text-slate-900 leading-tight mb-1">{trip.title}</h4>
                  <p className="text-xs font-semibold text-slate-500 mb-0.5"><i className="fa-regular fa-clock mr-1"></i> {trip.duration}</p>
                  <p className="text-xs font-semibold text-slate-500"><i className="fa-solid fa-location-dot mr-1"></i> {trip.location}</p>
                </div>
              </div>

              <div className="mt-4 space-y-3 border-t border-dashed border-gray-200 pt-4 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Package Cost <span className="text-xs text-slate-400">test</span></span>
                  <span className="font-medium">₹1,50,000</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Travelers</span>
                  <span className="font-medium">× {travelers}</span>
                </div>
                <div className="flex justify-between text-slate-600 border-b border-gray-100 pb-3">
                  <span>Subtotal</span>
                  <span className="font-medium">₹{(150000 * travelers).toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-green-600 font-bold">
                  <span>Discount Applied</span>
                  <span>-₹50,000</span>
                </div>
              </div>

              <div className="mt-4 flex justify-between rounded-xl bg-slate-900 p-4 text-white shadow-lg shadow-slate-200">
                <span className="font-medium text-sm text-slate-300">Total Payable</span>
                <strong className="text-xl">
                  ₹{(150000 * travelers - 50000).toLocaleString("en-IN")}
                </strong>
              </div>

              {adminMessage && (
                <div className="mt-4 rounded-lg bg-yellow-50 p-3 text-xs text-yellow-800 border border-yellow-100">
                  <strong>Note:</strong> {adminMessage}
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs font-bold text-slate-400">
              <i className="fa-solid fa-lock"></i> SSL Secured Payment
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookTrip;

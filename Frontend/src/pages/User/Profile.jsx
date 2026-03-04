import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = ({ onClose }) => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) return;

    setUser(JSON.parse(storedUser));

    import("../../services/api").then(({ getBookings }) => {
      getBookings()
        .then(data => setBookings(data))
        .catch(err => console.error(err))
        .finally(() => setLoading(false));
    });

  }, []);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')] bg-cover bg-center">
        <h2 className="rounded-xl bg-white/90 p-8 text-2xl font-bold text-[#222] shadow-xl backdrop-blur-sm">Please login to view your profile</h2>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center bg-[#f8f9fa] px-5 pb-20 pt-[100px]">
      {/* HEADER */}
      <div className="relative z-10 mb-10 flex w-full max-w-5xl items-center gap-6 rounded-2xl bg-white p-8 shadow-sm border border-slate-100">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-3xl font-bold text-blue-600 shadow-sm">
          {user.name?.charAt(0)?.toUpperCase() || "U"}
        </div>

        <div>
          <h2 className="mb-1 text-3xl font-bold text-slate-800">{user.name || "User"}</h2>
          <p className="text-slate-500">{user.email}</p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 grid w-full max-w-5xl grid-cols-[1fr_2.5fr] gap-8 md:grid-cols-1">
        {/* LEFT SIDE - ACTIONS */}
        <div className="h-fit rounded-2xl bg-white p-6 shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-400 text-xs uppercase tracking-wider mb-4">Account</h3>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              className="flex w-full items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 font-semibold text-slate-700 transition-all hover:bg-blue-50 hover:text-blue-600"
              onClick={() => {
                if (onClose) onClose();
                navigate("/add-review");
              }}
            >
              <i className="fa-solid fa-pen-nib"></i> Write a Review
            </button>

            <button
              type="button"
              className="flex w-full items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 font-semibold text-slate-700 transition-all hover:bg-blue-50 hover:text-blue-600"
              onClick={() => {
                if (onClose) onClose();
                navigate("/my-reviews");
              }}
            >
              <i className="fa-solid fa-star"></i> My Reviews
            </button>
          </div>
        </div>

        {/* RIGHT SIDE - BOOKINGS */}
        <div className="rounded-2xl bg-white p-8 shadow-sm border border-slate-100 min-h-[500px]">
          <h3 className="mb-6 text-xl font-bold text-slate-800 flex items-center gap-2">
            <i className="fa-solid fa-suitcase text-blue-500"></i> My Bookings
          </h3>

          {loading ? (
            <p className="text-slate-500">Loading your trips...</p>
          ) : bookings.length > 0 ? (
            <div className="flex flex-col gap-4">
              {bookings.map((booking) => (
                <div key={booking._id} className="border border-slate-100 rounded-xl p-5 hover:border-blue-300 transition-colors bg-slate-50">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold text-lg text-slate-900">{booking.tripTitle}</h4>
                      <p className="text-sm text-slate-500">{new Date(booking.travelDate).toLocaleDateString()} • {booking.travelers} Traveler(s)</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                      {booking.status}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm pt-3 border-t border-slate-200 mt-3">
                    <span className="text-slate-500 capitalize"><i className={`mr-2 fa-solid ${booking.type === 'flight' ? 'fa-plane' : booking.type === 'hotel' ? 'fa-hotel' : 'fa-earth-americas'}`}></i> {booking.type} Booking</span>
                    <span className="font-bold text-slate-800">₹{booking.totalPrice?.toLocaleString() || 'N/A'}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl text-slate-300">
                <i className="fa-solid fa-plane-slash"></i>
              </div>
              <h4 className="text-lg font-bold text-slate-700 mb-2">No bookings yet</h4>
              <p className="text-slate-500 mb-6">You haven't made any bookings. Start your journey today!</p>
              <button
                className="rounded-full bg-blue-600 px-8 py-2.5 font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-blue-700"
                onClick={() => navigate("/")}
              >
                Explorer Trips
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

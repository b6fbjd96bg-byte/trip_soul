import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPackages } from "../../services/api";

const AllTrips = () => {
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPackages()
      .then((res) => {
        // 🔥 Ensure correct structure
        const packagesArray = Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res)
          ? res
          : [];

        setTrips(packagesArray);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-10 text-center">Loading trips...</div>;

  return (
    <div className="min-h-screen bg-[#f8f9fa] p-10">
      <h1 className="text-4xl font-bold mb-8 text-[#1a1a1a]">All Trips</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trips.map((trip) => {
          const uniqueKey = trip.alias || trip.id || trip._id;
          const slug = trip.alias || trip.id || trip._id;

          if (!uniqueKey) {
            console.warn("Trip missing identifier:", trip);
            return null;
          }

          return (
            <div
              key={uniqueKey}
              className="bg-white p-6 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-all border border-gray-100 hover:border-blue-200"
              onClick={() => navigate(`/trips/${slug}`)}
            >
              <img
                src={trip.heroImg}
                alt={trip.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-bold mb-2">{trip.title}</h3>
              <p className="text-gray-600 mb-2">{trip.location}</p>
              <div className="font-bold text-blue-600">{trip.price}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllTrips;
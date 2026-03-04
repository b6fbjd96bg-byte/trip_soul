import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getDestinations } from "../../services/api";
import { saveReview } from "../../utils/reviewStorage";


const AddReview = () => {
  const { destination } = useParams(); // may be undefined
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const [destinations, setDestinations] = useState([]);

  // Fetch Destinations
  useEffect(() => {
    getDestinations().then(setDestinations).catch(console.error);
  }, []);

  // 🔒 SAFETY CHECK
  if (!user) {
    navigate("/");
    return null;
  }

  // 🔹 destination key (optional)
  const destinationKey = destination?.toLowerCase();
  const selectedDestination = destinationKey
    ? destinations.find(d => d.alias === destinationKey)
    : null;

  const [form, setForm] = useState({
    destinationId: destinationKey || "",
    rating: 5,
    title: "",
    comment: "",
    images: [],
  });

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const previews = files.map((file) => URL.createObjectURL(file));
    setForm({ ...form, images: previews });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.destinationId) {
      alert("Please select a destination");
      return;
    }

    const dest = destinations.find(d => d.alias === form.destinationId);

    const newReview = {
      id: Date.now(),
      userId: user.email,
      userName: user.name,
      userAvatar: user.name.charAt(0).toUpperCase(),
      destinationId: form.destinationId,
      destinationName: dest?.name || form.destinationId,
      rating: form.rating,
      title: form.title,
      comment: form.comment,
      images: form.images,
      createdAt: new Date().toISOString(),
    };

    saveReview(newReview);
    navigate(`/destination/${form.destinationId}`);
  };


  return (
    <div className="min-h-screen max-w-xl mx-auto py-20 px-5 bg-[#f8f9fa]">
      <h2 className="text-3xl font-bold mb-8 text-center text-[#1a1a1a]">
        Add Review{" "}
        {selectedDestination ? `for ${selectedDestination.name}` : ""}
      </h2>

      <form className="flex flex-col gap-6 bg-white p-8 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)]" onSubmit={handleSubmit}>
        {/* DESTINATION SELECT (ONLY IF NOT PRESELECTED) */}
        {!selectedDestination && (
          <select
            className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:border-[#2563eb] transition-colors appearance-none cursor-pointer"
            value={form.destinationId}
            onChange={(e) =>
              setForm({ ...form, destinationId: e.target.value })
            }
            required
          >
            <option value="">Select Destination</option>
            {destinations.map((dest) => (
              <option key={dest.alias} value={dest.alias}>
                {dest.name}
              </option>
            ))}

          </select>
        )}

        {/* RATING */}
        <select
          className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:border-[#2563eb] transition-colors appearance-none cursor-pointer"
          value={form.rating}
          onChange={(e) =>
            setForm({ ...form, rating: Number(e.target.value) })
          }
        >
          {[5, 4, 3, 2, 1].map((r) => (
            <option key={r} value={r}>
              {r} Stars
            </option>
          ))}
        </select>

        {/* TITLE */}
        <input
          className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:border-[#2563eb] transition-colors"
          type="text"
          placeholder="Review title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          required
        />

        {/* COMMENT */}
        <textarea
          className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:border-[#2563eb] transition-colors h-32 resize-none"
          placeholder="Share your travel experience..."
          value={form.comment}
          onChange={(e) =>
            setForm({ ...form, comment: e.target.value })
          }
          required
        />

        {/* IMAGES */}
        <input
          className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:border-[#2563eb] transition-colors"
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageUpload}
        />

        <div className="flex gap-2 overflow-x-auto mt-2 pb-2">
          {form.images.map((img, i) => (
            <img key={i} src={img} alt="preview" className="h-20 w-20 object-cover rounded-lg border border-gray-200 shadow-sm" />
          ))}
        </div>

        <button type="submit" className="w-full bg-[#2563eb] text-white py-4 rounded-xl font-bold shadow-lg hover:bg-[#1d4ed8] transition-all hover:-translate-y-0.5 hover:shadow-xl">Post Review</button>
      </form>
    </div>
  );
};

export default AddReview;

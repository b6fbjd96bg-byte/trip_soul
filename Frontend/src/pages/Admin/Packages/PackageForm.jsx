import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createPackage, updatePackage, getPackage, getDestinations } from "../../../services/api";

const PackageForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [loading, setLoading] = useState(false);
    const [destinations, setDestinations] = useState([]);
    const [formData, setFormData] = useState({
        title: "",
        alias: "",
        destinationId: "",
        location: "",
        duration: "",
        price: "",
        oldPrice: "",
        heroImg: "",
        description: "",
        highlights: "",
        inclusions: "",
        exclusions: "",
    });

    useEffect(() => {
        fetchDestinations();
        if (isEditMode) {
            fetchPackage();
        }
    }, [id]);

    const fetchDestinations = async () => {
        try {
            const data = await getDestinations();
            setDestinations(data);
        } catch (error) {
            console.error("Error fetching destinations:", error);
        }
    };

    const fetchPackage = async () => {
        try {
            setLoading(true);
            const data = await getPackage(id);
            setFormData({
                ...data,
                highlights: data.highlights ? data.highlights.join(", ") : "",
                inclusions: data.inclusions ? data.inclusions.join(", ") : "",
                exclusions: data.exclusions ? data.exclusions.join(", ") : "",
                // Handle nested destination object if populated
                destinationId: data.destinationId?._id || data.destinationId || "",
            });
        } catch (error) {
            console.error("Error fetching package:", error);
            alert("Failed to load package data");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const payload = {
            ...formData,
            highlights: formData.highlights.split(",").map((s) => s.trim()).filter(Boolean),
            inclusions: formData.inclusions.split(",").map((s) => s.trim()).filter(Boolean),
            exclusions: formData.exclusions.split(",").map((s) => s.trim()).filter(Boolean),
            // Ensure prices are strings or numbers as schema expects
            price: formData.price.toString(),
            oldPrice: formData.oldPrice?.toString(),
        };

        try {
            if (isEditMode) {
                await updatePackage(id, payload);
                alert("Package updated successfully!");
            } else {
                await createPackage(payload);
                alert("Package created successfully!");
            }
            navigate("/admin/packages");
        } catch (error) {
            console.error("Error saving package:", error);
            alert("Failed to save package. " + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEditMode && !formData.title) return <div className="p-6">Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-8">
            <h1 className="text-2xl font-bold mb-6">{isEditMode ? "Edit Package" : "Add New Package"}</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Title */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Package Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    {/* Alias */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Alias (Unique ID)</label>
                        <input
                            type="text"
                            name="alias"
                            value={formData.alias}
                            onChange={handleChange}
                            required
                            disabled={isEditMode}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2 disabled:bg-gray-100"
                        />
                    </div>

                    {/* Destination Dropdown */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Destination</label>
                        <select
                            name="destinationId"
                            value={formData.destinationId}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        >
                            <option value="">Select Destination</option>
                            {destinations.map(d => (
                                <option key={d.id || d._id} value={d.id || d._id}>{d.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Location (e.g. Paris, France)</label>
                        <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    {/* Duration */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Duration (e.g. 3 Days 2 Nights)</label>
                        <input
                            type="text"
                            name="duration"
                            value={formData.duration}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    {/* Price */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Price ($)</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    {/* Old Price */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Old Price ($) (Optional)</label>
                        <input
                            type="number"
                            name="oldPrice"
                            value={formData.oldPrice}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    {/* Hero Image */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Hero Image URL</label>
                        <input
                            type="text"
                            name="heroImg"
                            value={formData.heroImg}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    {/* Description */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea
                            name="description"
                            rows={4}
                            value={formData.description}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    {/* Lists */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Highlights (comma separated)</label>
                        <textarea
                            name="highlights"
                            rows={2}
                            placeholder="Eiffel Tower, Louvre Museum, River Cruise"
                            value={formData.highlights}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Inclusions (comma separated)</label>
                        <textarea
                            name="inclusions"
                            rows={2}
                            placeholder="Flight, Hotel, Breakfast"
                            value={formData.inclusions}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Exclusions (comma separated)</label>
                        <textarea
                            name="exclusions"
                            rows={2}
                            placeholder="Visa, Personal Expenses"
                            value={formData.exclusions}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>
                </div>

                <div className="flex justify-end gap-4">
                    <button
                        type="button"
                        onClick={() => navigate("/admin/packages")}
                        className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50"
                    >
                        {loading ? "Saving..." : "Save Package"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PackageForm;

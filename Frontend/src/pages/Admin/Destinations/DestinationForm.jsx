import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createDestination, updateDestination, getDestination } from "../../../services/api";

const DestinationForm = () => {
    const { id } = useParams(); // This will be the alias usually
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        alias: "",
        tagline: "",
        overview: "",
        whyVisit: "",
        bestTime: "",
        duration: "",
        startingPrice: "",
        heroImage: "",
        bestFor: "", // Comma separated for input
        vibeTags: "", // Comma separated for input
    });

    useEffect(() => {
        if (isEditMode) {
            fetchDestination();
        }
    }, [id]);

    const fetchDestination = async () => {
        try {
            setLoading(true);
            const data = await getDestination(id);
            // Transform arrays to comma-separated strings for the form
            setFormData({
                ...data,
                bestFor: data.bestFor ? data.bestFor.join(", ") : "",
                vibeTags: data.vibeTags ? data.vibeTags.join(", ") : "",
            });
        } catch (error) {
            console.error("Error fetching destination:", error);
            alert("Failed to load destination data");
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

        // Transform comma-separated strings back to arrays
        const payload = {
            ...formData,
            bestFor: formData.bestFor.split(",").map((s) => s.trim()).filter(Boolean),
            vibeTags: formData.vibeTags.split(",").map((s) => s.trim()).filter(Boolean),
        };

        try {
            if (isEditMode) {
                await updateDestination(id, payload);
                alert("Destination updated successfully!");
            } else {
                await createDestination(payload);
                alert("Destination created successfully!");
            }
            navigate("/admin/destinations");
        } catch (error) {
            console.error("Error saving destination:", error);
            alert("Failed to save destination. " + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEditMode && !formData.name) return <div className="p-6">Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-8">
            <h1 className="text-2xl font-bold mb-6">{isEditMode ? "Edit Destination" : "Add New Destination"}</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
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
                            disabled={isEditMode} // Usually don't want to change ID after creation to avoid breaking links
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2 disabled:bg-gray-100"
                        />
                    </div>

                    {/* Tagline */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Tagline</label>
                        <input
                            type="text"
                            name="tagline"
                            value={formData.tagline}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    {/* Overview */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Overview</label>
                        <textarea
                            name="overview"
                            rows={4}
                            value={formData.overview}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    {/* Why Visit */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Why Visit</label>
                        <textarea
                            name="whyVisit"
                            rows={3}
                            value={formData.whyVisit}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    {/* Basic Info */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Best Time to Visit</label>
                        <input
                            type="text"
                            name="bestTime"
                            value={formData.bestTime}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Duration (e.g. 5-7 days)</label>
                        <input
                            type="text"
                            name="duration"
                            value={formData.duration}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Starting Price</label>
                        <input
                            type="text"
                            name="startingPrice"
                            value={formData.startingPrice}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    {/* Hero Image */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Hero Image URL</label>
                        <input
                            type="text"
                            name="heroImage"
                            value={formData.heroImage}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    {/* Lists */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Best For (comma separated)</label>
                        <input
                            type="text"
                            name="bestFor"
                            placeholder="Couples, Families, Adventure"
                            value={formData.bestFor}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Vibe Tags (comma separated)</label>
                        <input
                            type="text"
                            name="vibeTags"
                            placeholder="Relaxing, Beach, Nightlife"
                            value={formData.vibeTags}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
                        />
                    </div>
                </div>

                <div className="flex justify-end gap-4">
                    <button
                        type="button"
                        onClick={() => navigate("/admin/destinations")}
                        className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50"
                    >
                        {loading ? "Saving..." : "Save Destination"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default DestinationForm;

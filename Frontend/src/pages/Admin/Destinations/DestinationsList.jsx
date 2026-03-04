import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDestinations, deleteDestination } from "../../../services/api";
import { PencilIcon, TrashIcon, PlusIcon } from "@heroicons/react/24/outline";

const DestinationsList = () => {
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDestinations();
    }, []);

    const fetchDestinations = async () => {
        try {
            const data = await getDestinations();
            setDestinations(data);
        } catch (error) {
            console.error("Error fetching destinations:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this destination?")) {
            try {
                // Note: The API might expect the ID string, but frontend uses alias often.
                // Based on model, _id is internal, alias is public id.
                // The delete API usually expects the DB _id or alias depending on backend implementation.
                // Let's assume the API handles the ID we see in the object (usually normalized to 'id' by toJSON or just _id).
                // Checking api.js, it calls `/destinations/${id}`. 
                // The backend controller usually finds by ID. 
                // Let's use `_id` if available, else `id`.
                await deleteDestination(id);
                fetchDestinations();
            } catch (error) {
                console.error("Delete failed", error);
                alert("Failed to delete destination");
            }
        }
    };

    if (loading) return <div className="p-6">Loading...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Destinations</h1>
                <Link
                    to="/admin/destinations/new"
                    className="bg-primary text-white px-4 py-2 rounded-lg flex items-center hover:bg-primary-dark"
                >
                    <PlusIcon className="h-5 w-5 mr-2" />
                    Add Destination
                </Link>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Alias</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {destinations.map((dest) => (
                            <tr key={dest.id || dest._id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <img
                                        src={dest.heroImage}
                                        alt={dest.name}
                                        className="h-10 w-16 object-cover rounded"
                                        onError={(e) => e.target.src = 'https://via.placeholder.com/150'}
                                    />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{dest.name}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {dest.alias || dest.id}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {dest.duration}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <Link
                                        to={`/admin/destinations/edit/${dest.alias || dest.id}`} // Using alias for cleaner URLs if supported
                                        className="text-indigo-600 hover:text-indigo-900 mr-4"
                                    >
                                        <PencilIcon className="h-5 w-5 inline" />
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(dest.id || dest._id)} // Pass the actual ID for deletion if possible
                                        className="text-red-600 hover:text-red-900"
                                    >
                                        <TrashIcon className="h-5 w-5 inline" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DestinationsList;

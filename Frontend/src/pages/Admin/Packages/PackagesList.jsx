import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPackages, deletePackage } from "../../../services/api";
import { PencilIcon, TrashIcon, PlusIcon } from "@heroicons/react/24/outline";

const PackagesList = () => {
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPackages();
    }, []);

    const fetchPackages = async () => {
        try {
            const data = await getPackages();
            setPackages(data);
        } catch (error) {
            console.error("Error fetching packages:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this package?")) {
            try {
                await deletePackage(id);
                fetchPackages();
            } catch (error) {
                console.error("Delete failed", error);
                alert("Failed to delete package");
            }
        }
    };

    if (loading) return <div className="p-6">Loading...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Packages</h1>
                <Link
                    to="/admin/packages/new"
                    className="bg-primary text-white px-4 py-2 rounded-lg flex items-center hover:bg-primary-dark"
                >
                    <PlusIcon className="h-5 w-5 mr-2" />
                    Add Package
                </Link>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {packages.map((pkg) => (
                            <tr key={pkg.id || pkg._id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <img
                                        src={pkg.heroImg}
                                        alt={pkg.title}
                                        className="h-10 w-16 object-cover rounded"
                                        onError={(e) => (e.target.src = "https://via.placeholder.com/150")}
                                    />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{pkg.title}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {pkg.location}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                    {pkg.price ? `$${pkg.price}` : 'N/A'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <Link
                                        to={`/admin/packages/edit/${pkg.alias || pkg.id}`}
                                        className="text-indigo-600 hover:text-indigo-900 mr-4"
                                    >
                                        <PencilIcon className="h-5 w-5 inline" />
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(pkg.id || pkg._id)}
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

export default PackagesList;

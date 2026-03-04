import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDestinations, getPackages, getBookings } from "../../services/api";
import { MapPinIcon, BriefcaseIcon, TicketIcon } from "@heroicons/react/24/outline";

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        destinations: 0,
        packages: 0,
        bookings: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [destData, pkgData, bookingData] = await Promise.all([
                    getDestinations(),
                    getPackages(),
                    getBookings(),
                ]);
                setStats({
                    destinations: destData.length,
                    packages: pkgData.length,
                    bookings: bookingData.length,
                });
            } catch (error) {
                console.error("Error fetching stats:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return <div className="p-6">Loading stats...</div>;
    }

    const statCards = [
        {
            title: "Total Destinations",
            value: stats.destinations,
            icon: MapPinIcon,
            color: "bg-blue-500",
            link: "/admin/destinations",
        },
        {
            title: "Total Packages",
            value: stats.packages,
            icon: BriefcaseIcon,
            color: "bg-green-500",
            link: "/admin/packages",
        },
        {
            title: "Total Bookings",
            value: stats.bookings,
            icon: TicketIcon,
            color: "bg-purple-500",
            link: "/admin/bookings",
        },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {statCards.map((card) => (
                    <Link
                        key={card.title}
                        to={card.link}
                        className="bg-white rounded-xl shadow-md p-6 flex items-center hover:shadow-lg transition-shadow"
                    >
                        <div className={`p-4 rounded-full ${card.color} text-white mr-4`}>
                            <card.icon className="h-8 w-8" />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">{card.title}</p>
                            <p className="text-2xl font-bold">{card.value}</p>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="mt-12">
                <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                <div className="flex gap-4">
                    <Link to="/admin/destinations/new" className="btn-primary">Add Destination</Link>
                    <Link to="/admin/packages/new" className="btn-secondary">Add Package</Link>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;

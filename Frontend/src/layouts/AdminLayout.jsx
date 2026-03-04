import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { logoutUser } from "../services/api";
import {
    Squares2X2Icon,
    MapPinIcon,
    BriefcaseIcon,
    TicketIcon,
    ArrowLeftOnRectangleIcon
} from "@heroicons/react/24/outline";

const AdminLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logoutUser();
            navigate("/");
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    const menuItems = [
        { name: "Dashboard", path: "/admin", icon: Squares2X2Icon },
        { name: "Destinations", path: "/admin/destinations", icon: MapPinIcon },
        { name: "Packages", path: "/admin/packages", icon: BriefcaseIcon },
        { name: "Bookings", path: "/admin/bookings", icon: TicketIcon },
    ];

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <div className="w-64 bg-white shadow-lg z-10 hidden md:flex flex-col">
                <div className="flex items-center justify-center h-16 border-b">
                    <Link to="/" className="text-2xl font-bold text-primary">
                        TripSoul Admin
                    </Link>
                </div>
                <div className="flex-1 overflow-y-auto py-4">
                    <nav className="px-4 space-y-2">
                        {menuItems.map((item) => {
                            const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
                            return (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${isActive
                                            ? "bg-primary text-white"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                                        }`}
                                >
                                    <item.icon className="h-5 w-5 mr-3" />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
                <div className="p-4 border-t">
                    <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                    >
                        <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-3" />
                        Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Mobile Header (Optional, simplified for now) */}
                <header className="md:hidden bg-white shadow p-4 flex justify-between items-center">
                    <span className="font-bold">TripSoul Admin</span>
                    {/* Add mobile menu toggle here if needed */}
                </header>

                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;

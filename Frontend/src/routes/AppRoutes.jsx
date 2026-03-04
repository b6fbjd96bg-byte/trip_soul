import { Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";

import Home from "../pages/Home/Home";
import AllTrips from "../pages/Trips/AllTrips";
import TripDetails from "../pages/Trips/TripDetails";
import BookTrip from "../pages/Trips/BookTrip";
import Profile from "../pages/User/Profile";
import DestinationDetails from "../pages/Destinations/DestinationDetails";
import AboutUs from "../pages/About/AboutUs";
import Contact from "../pages/Contact/ContactUs";
import Offers from "../pages/Offers/Offers";
import Experiences from "../pages/Experience/Experiences";
import NotFound from "../pages/NotFound";
import PrivacyPolicy from "../pages/Policies/privacy-policy";
import Terms from "../pages/Policies/Terms";
import Blog from "../pages/Reviews/Blog";
import Careers from "../pages/Careers/Careers";

import FlightSearch from "../pages/Flights/FlightSearch";
import FlightBooking from "../pages/Flights/FlightBooking";
import HotelSearch from "../pages/Hotels/HotelSearch";
import HotelDetails from "../pages/Hotels/HotelDetails";
import HotelBooking from "../pages/Hotels/HotelBooking";

import AddReview from "../pages/Reviews/AddReview";
import MyReviews from "../pages/Reviews/MyReviews";

// ADMIN IMPORTS
import ProtectedRoute from "../components/ProtectedRoute";
import AdminLayout from "../layouts/AdminLayout";
import AdminDashboard from "../pages/Admin/AdminDashboard";
import DestinationsList from "../pages/Admin/Destinations/DestinationsList";
import DestinationForm from "../pages/Admin/Destinations/DestinationForm";
import PackagesList from "../pages/Admin/Packages/PackagesList";
import PackageForm from "../pages/Admin/Packages/PackageForm";
import BookingsList from "../pages/Admin/Bookings/BookingsList";

const AppRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />

        {/* TRIPS */}
        <Route path="/trips" element={<AllTrips />} />
        <Route path="/trips/:id" element={<TripDetails />} />
        <Route path="/book" element={<BookTrip />} />

        {/* DESTINATIONS */}
        <Route path="/destination/:name" element={<DestinationDetails />} />

        {/* FLIGHTS */}
        <Route path="/flights" element={<FlightSearch />} />
        <Route path="/flights/booking" element={<FlightBooking />} />

        {/* HOTELS */}
        <Route path="/hotels" element={<HotelSearch />} />
        <Route path="/hotels/booking" element={<HotelBooking />} />
        <Route path="/hotels/:id" element={<HotelDetails />} />

        {/* STATIC PAGES */}
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/careers" element={<Careers/>}/>

        {/* USER */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/add-review" element={<AddReview />} />
        <Route path="/add-review/:destination" element={<AddReview />} />
        <Route path="/my-reviews" element={<MyReviews />} />

        {/* ADMIN ROUTES */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly={true}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />

          <Route path="destinations" element={<DestinationsList />} />
          <Route path="destinations/new" element={<DestinationForm />} />
          <Route path="destinations/edit/:id" element={<DestinationForm />} />

          <Route path="packages" element={<PackagesList />} />
          <Route path="packages/new" element={<PackageForm />} />
          <Route path="packages/edit/:id" element={<PackageForm />} />

          <Route path="bookings" element={<BookingsList />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};

export default AppRoutes;

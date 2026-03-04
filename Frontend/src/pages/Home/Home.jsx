import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getDestinations, getPackages } from "../../services/api";

// Components
import HeroBanner from "../../components/home/HeroBanner";
import DestinationStrip from "../../components/home/DestinationStrip";
import PackageSection from "../../components/home/PackageSection";
import CustomPackageForm from "../../components/home/CustomPackageForm";
import FeaturedDestinations from "../../components/home/FeaturedDestinations";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import ReviewsSection from "../../components/home/ReviewsSection";

const DESTINATION_UI_META = {
  Goa: { icon: "fa-solid fa-umbrella-beach", color: "text-orange-500 bg-orange-50" },
  Maldives: { icon: "fa-solid fa-water", color: "text-blue-500 bg-blue-50" },
  Thailand: { icon: "fa-solid fa-vihara", color: "text-amber-500 bg-amber-50" },
  Dubai: { icon: "fa-solid fa-building", color: "text-slate-600 bg-slate-50" },
  Kashmir: { icon: "fa-regular fa-snowflake", color: "text-sky-500 bg-sky-50" },
  Ladakh: { icon: "fa-solid fa-mountain", color: "text-stone-500 bg-stone-50" },
  Singapore: { icon: "fa-solid fa-city", color: "text-purple-500 bg-purple-50" },
  Kerala: { icon: "fa-solid fa-leaf", color: "text-green-500 bg-green-50" },
  Europe: { icon: "fa-solid fa-earth-europe", color: "text-indigo-500 bg-indigo-50" },
  Turkey: { icon: "fa-solid fa-mosque", color: "text-teal-500 bg-teal-50" },
  Bali: { icon: "fa-solid fa-spa", color: "text-pink-500 bg-pink-50" },
  Paris: { icon: "fa-solid fa-heart", color: "text-rose-500 bg-rose-50" },
  London: { icon: "fa-solid fa-landmark", color: "text-red-500 bg-red-50" },
};

const Home = () => {
  const location = useLocation();
  const [showPopup, setShowPopup] = useState(false);
  const tripTitle = location.state?.tripTitle;

  const [destinations, setDestinations] = useState([]);
  const [allPackages, setAllPackages] = useState([]);

  const [europePackages, setEuropePackages] = useState([]);
  const [indiaPackages, setIndiaPackages] = useState([]);
  const [honeymoonPackages, setHoneymoonPackages] = useState([]);

  const [loading, setLoading] = useState(true);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dests, pkgs] = await Promise.all([
          getDestinations(),
          getPackages(),
        ]);

        // Format Destinations
        const formattedDestinations = dests.map((d) => ({
          name: d.name,
          alias: d.alias,
          tagline: d.tagline,
          heroImage: d.heroImage,
          icon: DESTINATION_UI_META[d.name]?.icon || "fa-solid fa-map-pin",
          color:
            DESTINATION_UI_META[d.name]?.color ||
            "text-slate-500 bg-slate-50",
        }));

        setDestinations(formattedDestinations);
        setAllPackages(pkgs);

        // Format package for UI
        const processPkg = (p) => ({
          title: p.title,
          route:
            p.highlights?.length > 0
              ? p.highlights.slice(0, 2).join(" • ")
              : p.location || "Explore",
          price: p.price,
          img: p.heroImg,
          alias: p.alias,
          rating: p.rating,
          reviews: p.reviews,
          duration: p.duration,
        });

        // Keyword Groups
        const europeKeyWords = [
          "France",
          "Switzerland",
          "United Kingdom",
          "Italy",
          "Netherlands",
          "Spain",
          "Greece",
          "Iceland",
        ];

        const indiaKeyWords = ["India"];

        const honeymoonKeyWords = [
          "Maldives",
          "Bali",
          "Paris",
          "Santorini",
          "Mauritius",
          "Swiss",
        ];

        // Categorization
        const europe = pkgs.filter((p) =>
          europeKeyWords.some((k) => p.location?.includes(k))
        );

        const india = pkgs.filter((p) =>
          indiaKeyWords.some((k) => p.location?.includes(k))
        );

        const honeymoon = pkgs.filter(
          (p) =>
            honeymoonKeyWords.some(
              (k) =>
                p.title?.includes(k) ||
                p.location?.includes(k)
            )
        );

        // ✅ LIMIT FOR HOME PAGE (Professional Fix)
        setEuropePackages(europe.map(processPkg).slice(0, 8));
        setIndiaPackages(india.map(processPkg).slice(0, 8));
        setHoneymoonPackages(honeymoon.map(processPkg).slice(0, 6));

      } catch (err) {
        console.error("Error fetching home data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSearch = (query) => {
    if (!query) {
      setIsSearching(false);
      setSearchResults([]);
      return;
    }

    setSearchQuery(query);
    setIsSearching(true);

    const lowerQuery = query.toLowerCase();

    const findings = allPackages.filter((trip) =>
      trip.title?.toLowerCase().includes(lowerQuery) ||
      trip.location?.toLowerCase().includes(lowerQuery) ||
      trip.description?.toLowerCase().includes(lowerQuery)
    );

    const formattedResults = findings.map((p) => ({
      title: p.title,
      route:
        p.highlights?.length > 0
          ? p.highlights.slice(0, 2).join(" • ")
          : p.location,
      price: p.price,
      img: p.heroImg,
      alias: p.alias,
      rating: p.rating,
      reviews: p.reviews,
      duration: p.duration,
    }));

    setSearchResults(formattedResults);
  };

  useEffect(() => {
    if (location.state?.bookingSuccess) {
      setShowPopup(true);
      const timer = setTimeout(() => setShowPopup(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white">
        <div className="text-center">
          <i className="fa-solid fa-plane-up animate-bounce text-4xl text-blue-500 mb-4"></i>
          <p className="text-slate-500 font-medium">
            Preparing your adventure...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50">
      <HeroBanner onSearch={handleSearch} />
      <DestinationStrip destinations={destinations} />

      <div id="search-results">
        {isSearching ? (
          <PackageSection
            id="search"
            title={`Results for "${searchQuery}"`}
            subtitle={`${searchResults.length} experiences found`}
            packages={searchResults}
          />
        ) : (
          <>
            <PackageSection
              id="europe"
              title="Europe Packages"
              subtitle="Timeless cities and unforgettable landscapes"
              packages={europePackages}
            />

            <PackageSection
              id="india"
              title="Explore India"
              subtitle="From the Himalayas to the backwaters"
              packages={indiaPackages}
            />

            <PackageSection
              id="honeymoon"
              title="Honeymoon Specials"
              subtitle="Romantic getaways for just the two of you"
              packages={honeymoonPackages}
            />

            <CustomPackageForm destinations={destinations} />
            <WhyChooseUs />
            <FeaturedDestinations destinations={destinations} />
            <ReviewsSection />
          </>
        )}
      </div>

      {showPopup && (
        <div className="fixed bottom-10 right-10 z-[9999] flex items-center gap-4 rounded-xl bg-white p-5 shadow-2xl border border-green-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
            <i className="fa-solid fa-check text-xl"></i>
          </div>
          <div>
            <h4 className="font-bold text-slate-800">
              Booking Confirmed!
            </h4>
            <p className="text-sm text-slate-500">
              Trip to <b>{tripTitle || "Your Destination"}</b> has been booked.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
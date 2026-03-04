const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const Destination = require("../models/Destination.model");
const Package = require("../models/Package.model");
const User = require("../models/User.model");

// Load env vars
dotenv.config({ path: path.join(__dirname, "../.env") });

// Connect to DB
mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("MongoDB Connected for Seeding Full Data");
});

const importData = async () => {
    try {
        // 1. Clear existing data
        await Destination.deleteMany();
        await Package.deleteMany();
        await User.deleteMany();
        console.log("Data Destroyed... (Cleaning slate)");

        // 2. Define Full Data Manually (Reconstructed to match Home.jsx UI Meta)
        /*
          Keys from Home.jsx:
          Goa, Maldives, Thailand, Dubai, Kashmir, Ladakh, Singapore, Kerala, 
          Europe, Turkey, Bali, Paris, London
        */

        const destinationsData = [
            { name: "Goa", alias: "goa", heroImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80", tagline: "Pearl of the Orient" },
            { name: "Maldives", alias: "maldives", heroImage: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80", tagline: "Tropical Paradise" },
            { name: "Thailand", alias: "thailand", heroImage: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80", tagline: "Land of Smiles" },
            { name: "Dubai", alias: "dubai", heroImage: "https://images.unsplash.com/photo-1512453979798-5ea904ac6605?w=800&q=80", tagline: "City of Gold" },
            { name: "Kashmir", alias: "kashmir", heroImage: "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800&q=80", tagline: "Heaven on Earth" },
            { name: "Kerala", alias: "kerala", heroImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80", tagline: "God's Own Country" },
            { name: "Bali", alias: "bali", heroImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80", tagline: "Island of Gods" },
            { name: "Paris", alias: "paris", heroImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80", tagline: "City of Light" },
            { name: "Switzerland", alias: "switzerland", heroImage: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800&q=80", tagline: "The Alps" },
            { name: "London", alias: "london", heroImage: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80", tagline: "The Big Smoke" },
            { name: "Singapore", alias: "singapore", heroImage: "https://images.unsplash.com/photo-1525625293386-3f8f99389e86?w=800&q=80", tagline: "The Lion City" },
            { name: "Turkey", alias: "turkey", heroImage: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80", tagline: "Where East Meets West" },
            { name: "Ladakh", alias: "ladakh", heroImage: "https://images.unsplash.com/photo-1581793433932-a5677b494639?w=800&q=80", tagline: "Land of High Passes" },
            { name: "Europe", alias: "europe", heroImage: "https://images.unsplash.com/photo-1471341971474-273d340dc266?w=800&q=80", tagline: "The Old Continent" }
        ];

        const createdDestinations = await Destination.create(destinationsData);
        console.log(`Imported ${createdDestinations.length} Destinations`);

        // Helper to find dest ID
        const getDestId = (name) => {
            const d = createdDestinations.find(cd => cd.name.toLowerCase() === name.toLowerCase());
            return d ? d._id : null;
        };

        const packagesData = [
            // INDIA
            {
                title: "Majestic Kashmir",
                alias: "majestic-kashmir",
                destinationId: getDestId("Kashmir"),
                location: "Srinagar, India",
                price: "₹15,000",
                oldPrice: "₹20,000",
                duration: "5 Days 4 Nights",
                heroImg: "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?w=800&q=80",
                highlights: ["Dal Lake", "Gulmarg", "Pahalgam"],
                description: "Experience the heaven on earth with our Kashmir package.",
            },
            {
                title: "Kerala Backwaters",
                alias: "kerala-backwaters",
                destinationId: getDestId("Kerala"),
                location: "Alleppey, India",
                price: "₹12,000",
                oldPrice: "₹18,000",
                duration: "4 Days 3 Nights",
                heroImg: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
                highlights: ["Houseboat", "Munnar", "Thekkady"],
                description: "Relax in the serene backwaters of Kerala.",
            },
            {
                title: "Goa Beach Party",
                alias: "goa-beach-party",
                destinationId: getDestId("Goa"),
                location: "Goa, India",
                price: "₹8,000",
                oldPrice: "₹12,000",
                duration: "3 Days 2 Nights",
                heroImg: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
                highlights: ["Baga Beach", "nightlife", "Watersports"],
                description: "Enjoy the sun, sand, and sea in Goa.",
            },
            {
                title: "Ladakh Adventure",
                alias: "ladakh-adventure",
                destinationId: getDestId("Ladakh"),
                location: "Leh, Ladakh",
                price: "₹25,000",
                oldPrice: "₹30,000",
                duration: "6 Days 5 Nights",
                heroImg: "https://images.unsplash.com/photo-1581793433932-a5677b494639?w=800&q=80",
                highlights: ["Pangong Lake", "Nubra Valley", "Khardung La"],
                description: "An adventurous trip to the land of high passes.",
            },

            // EUROPE
            {
                title: "Romantic Paris",
                alias: "romantic-paris",
                destinationId: getDestId("Paris"),
                location: "Paris, France",
                price: "₹1,20,000",
                oldPrice: "₹1,50,000",
                duration: "6 Days 5 Nights",
                heroImg: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
                highlights: ["Eiffel Tower", "Louvre", "Seine Cruise"],
                description: "The city of love awaits you.",
            },
            {
                title: "Swiss Alps Adventure",
                alias: "swiss-alps",
                destinationId: getDestId("Switzerland"),
                location: "Zurich, Switzerland",
                price: "₹1,50,000",
                oldPrice: "₹1,80,000",
                duration: "7 Days 6 Nights",
                heroImg: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800&q=80",
                highlights: ["Jungfraujoch", "Lucerne", "Interlaken"],
                description: "Breathtaking views of the Swiss Alps.",
            },
            {
                title: "London Calling",
                alias: "london-calling",
                destinationId: getDestId("London"),
                location: "London, UK",
                price: "₹90,000",
                oldPrice: "₹1,10,000",
                duration: "5 Days 4 Nights",
                heroImg: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
                highlights: ["Big Ben", "London Eye", "Tower Bridge"],
                description: "Explore the historic city of London.",
            },

            // INTERNATIONAL
            {
                title: "Maldives Luxury",
                alias: "maldives-luxury",
                destinationId: getDestId("Maldives"),
                location: "Malé, Maldives",
                price: "₹1,00,000",
                oldPrice: "₹1,40,000",
                duration: "5 Days 4 Nights",
                heroImg: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
                highlights: ["Water Villa", "Snorkeling", "Candlelight Dinner"],
                description: "The ultimate honeymoon destination.",
            },
            {
                title: "Bali Escape",
                alias: "bali-escape",
                destinationId: getDestId("Bali"),
                location: "Ubud, Bali",
                price: "₹60,000",
                oldPrice: "₹80,000",
                duration: "6 Days 5 Nights",
                heroImg: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
                highlights: ["Temple Tour", "Rice Terraces", "Beach Club"],
                description: "Experience the magic of the Island of Gods.",
            },
            {
                title: "Dubai Extravaganza",
                alias: "dubai-extravaganza",
                destinationId: getDestId("Dubai"),
                location: "Dubai, UAE",
                price: "₹35,000",
                oldPrice: "₹45,000",
                duration: "5 Days 4 Nights",
                heroImg: "https://images.unsplash.com/photo-1512453979798-5ea904ac6605?w=800&q=80",
                highlights: ["Burj Khalifa", "Desert Safari", "Dubai Mall"],
                description: "Experience the luxury and modernity of Dubai.",
            },
            {
                title: "Amazing Thailand",
                alias: "amazing-thailand",
                destinationId: getDestId("Thailand"),
                location: "Bangkok, Thailand",
                price: "₹30,000",
                oldPrice: "₹40,000",
                duration: "5 Days 4 Nights",
                heroImg: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80",
                highlights: ["Grand Palace", "Phuket Beach", "Thai Massage"],
                description: "Discover the beauty and culture of Thailand.",
            },
            {
                title: "Turkey Delight",
                alias: "turkey-delight",
                destinationId: getDestId("Turkey"),
                location: "Istanbul, Turkey",
                price: "₹70,000",
                oldPrice: "₹85,000",
                duration: "7 Days 6 Nights",
                heroImg: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80",
                highlights: ["Cappadocia", "Hagia Sophia", "Bosphorus Cruise"],
                description: "A journey through history and culture.",
            },
            {
                title: "Singapore Fling",
                alias: "singapore-fling",
                destinationId: getDestId("Singapore"),
                location: "Singapore",
                price: "₹40,000",
                oldPrice: "₹50,000",
                duration: "4 Days 3 Nights",
                heroImg: "https://images.unsplash.com/photo-1525625293386-3f8f99389e86?w=800&q=80",
                highlights: ["Marina Bay Sands", "Gardens by the Bay", "Sentosa"],
                description: "Explore the vibrant city-state of Singapore.",
            }
        ];

        await Package.create(packagesData);
        console.log(`Imported ${packagesData.length} Packages`);

        // 5. Create Admin User
        await User.create({
            name: "Admin User",
            email: "admin@tripsoul.com",
            password: "password123",
            role: "admin"
        });
        console.log("Admin User Created");

        console.log("Data Restored Successfully!");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

importData();

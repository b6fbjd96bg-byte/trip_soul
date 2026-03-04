require('dotenv').config({ path: './.env' });
const mongoose = require('mongoose');
const Flight = require('../models/Flight.model');
const Hotel = require('../models/Hotel.model');

// Connect to DB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for Seeding');
    } catch (err) {
        console.error('DB Connection Failed', err);
        process.exit(1);
    }
};

const seedFlights = [
    {
        airline: "Indigo",
        flightNumber: "6E-205",
        from: "Delhi",
        to: "Mumbai",
        departureTime: new Date("2026-03-10T10:00:00"),
        arrivalTime: new Date("2026-03-10T12:10:00"),
        duration: "2h 10m",
        price: 4500,
        stops: 0,
        class: "Economy",
        logo: "https://upload.wikimedia.org/wikipedia/en/thumb/9/93/IndiGo_Airline_logo.svg/1200px-IndiGo_Airline_logo.svg.png"
    },
    {
        airline: "Air India",
        flightNumber: "AI-101",
        from: "New York",
        to: "London",
        departureTime: new Date("2026-04-15T18:00:00"),
        arrivalTime: new Date("2026-04-16T06:00:00"),
        duration: "7h 00m",
        price: 45000,
        stops: 0,
        class: "Business",
        logo: "https://upload.wikimedia.org/wikipedia/en/thumb/e/e3/Air_India_Logo.svg/1200px-Air_India_Logo.svg.png"
    },
    {
        airline: "Emirates",
        flightNumber: "EK-500",
        from: "Dubai",
        to: "Mumbai",
        departureTime: new Date("2026-05-20T14:30:00"),
        arrivalTime: new Date("2026-05-20T19:00:00"),
        duration: "3h 00m",
        price: 22000,
        stops: 0,
        class: "Economy",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Emirates_logo.svg/1024px-Emirates_logo.svg.png"
    },
    {
        airline: "Vistara",
        flightNumber: "UK-981",
        from: "Delhi",
        to: "Goa",
        departureTime: new Date("2026-03-12T09:00:00"),
        arrivalTime: new Date("2026-03-12T11:45:00"),
        duration: "2h 45m",
        price: 6500,
        stops: 0,
        class: "Economy",
        logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b3/Vistara_logo.svg/1200px-Vistara_logo.svg.png"
    }
];

const seedHotels = [
    {
        name: "Taj Mahal Palace",
        location: "Mumbai",
        address: "Apollo Bunder, Mumbai, Maharashtra",
        pricePerNight: 25000,
        rating: 5,
        amenities: ["Free WiFi", "Swimming Pool", "Spa", "Sea View"],
        images: ["https://cf.bstatic.com/xdata/images/hotel/max1024x768/49845348.jpg?k=33ec4aef00b5832a220551065969566373059483325048593450375932599285&o=&hp=1"],
        description: "The Taj Mahal Palace is a heritage, five-star, luxury hotel built in the Saracenic Revival style in the Colaba area of Mumbai.",
        rooms: [
            { type: "Luxury Grand", price: 25000, available: true },
            { type: "Taj Club", price: 35000, available: true }
        ]
    },
    {
        name: "Ritz Paris",
        location: "Paris",
        address: "15 Place Vendôme, 75001 Paris, France",
        pricePerNight: 120000,
        rating: 5,
        amenities: ["Spa", "Michelin Dining", "Garden", "Historic"],
        images: ["https://cf.bstatic.com/xdata/images/hotel/max1024x768/73466184.jpg?k=c74620f592231260460460408460678850604604609805980585098&o=&hp=1"],
        description: "A legendary hotel in the heart of Paris.",
        rooms: [
            { type: "Superior Room", price: 120000, available: true },
            { type: "Suite", price: 300000, available: true }
        ]
    },
    {
        name: "Grand Hyatt Goa",
        location: "Goa",
        address: "P.O. Goa University, Bambolim, Goa",
        pricePerNight: 18000,
        rating: 5,
        amenities: ["Beach Access", "Casino", "Pool", "Bar"],
        images: ["https://assets.hyatt.com/content/dam/hyatt/hyattdam/images/2015/05/07/1210/Grand-Hyatt-Goa-P088-Aerial-View.jpg/Grand-Hyatt-Goa-P088-Aerial-View.16x9.jpg"],
        description: "Overlooking Bambolim Bay, this luxury resort is inspired by 17th-century Indo-Portuguese architecture.",
        rooms: [
            { type: "Standard King", price: 18000, available: true },
            { type: "Bay View", price: 22000, available: true }
        ]
    }
];

const seedData = async () => {
    await connectDB();

    // Clear existing
    await Flight.deleteMany({});
    await Hotel.deleteMany({});
    console.log('Cleared existing Flights and Hotels');

    // Insert new
    await Flight.insertMany(seedFlights);
    await Hotel.insertMany(seedHotels);

    console.log('✅ Seeding Complete: Added Flights and Hotels');
    process.exit();
};

seedData();

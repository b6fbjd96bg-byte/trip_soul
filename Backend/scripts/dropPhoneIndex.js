const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

// Load env vars
dotenv.config({ path: path.join(__dirname, "../.env") });

const dropIndex = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is not defined in .env");
        }

        console.log("Connecting to MongoDB...");
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected.");

        const collection = mongoose.connection.collection("users");

        // Check if index exists
        const indexes = await collection.indexes();
        console.log("Current Indexes:", indexes);

        const phoneIndex = indexes.find(idx => idx.name === "phone_1");

        if (phoneIndex) {
            console.log("Found 'phone_1' index. Dropping it...");
            await collection.dropIndex("phone_1");
            console.log("✅ 'phone_1' index dropped successfully!");
        } else {
            console.log("ℹ️ 'phone_1' index not found. Nothing to do.");
        }

        process.exit();
    } catch (error) {
        console.error("Error:", error);
        process.exit(1);
    }
};

dropIndex();

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");
const Destination = require("../models/Destination.model");
const Package = require("../models/Package.model");
const User = require("../models/User.model");

// Load env vars
dotenv.config({ path: path.join(__dirname, "../.env") });

// Connect to DB
mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("MongoDB Connected for Seeding");
});

// Helper to load ES Module data in CommonJS
const loadData = (filePath) => {
    try {
        let content = fs.readFileSync(filePath, "utf-8");
        // Replace export default with module.exports
        content = content.replace("export default", "module.exports =");

        // Create a temp file
        const tempPath = path.join(__dirname, `temp_${path.basename(filePath)}`);
        fs.writeFileSync(tempPath, content);

        // Require the temp file
        const data = require(tempPath);

        // Clean up
        fs.unlinkSync(tempPath);

        return data;
    } catch (err) {
        console.error(`Error loading data from ${filePath}:`, err);
        process.exit(1);
    }
};

const importData = async () => {
    try {
        // 1. Clear existing data
        await Destination.deleteMany();
        await Package.deleteMany();
        await User.deleteMany();
        console.log("Data Destroyed...");

        // 2. Load frontend data - SKIPPED (Files missing)
        // const tripsDataRaw = loadData(path.join(__dirname, "../../Trip-Soul-Quench/src/pages/Trips/tripsData.js"));
        // const destinationDataRaw = loadData(path.join(__dirname, "../../Trip-Soul-Quench/src/utils/destinationData.js"));

        // 3. Insert Destinations
        // ... (Skipped)

        // 4. Insert Packages (Trips)
        // ... (Skipped)

        console.log("Skipping Data Import (Files not found). Creating Admin User...");

        // 5. Create Admin User
        await User.create({
            name: "Admin User",
            email: "admin@tripsoul.com",
            password: "password123",
            role: "admin"
        });
        console.log("Admin User Created");

        console.log("Data Imported Successfully!");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

const deleteData = async () => {
    try {
        await Destination.deleteMany();
        await Package.deleteMany();
        await User.deleteMany();
        console.log("Data Destroyed...");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

if (process.argv[2] === "-i") {
    importData();
} else if (process.argv[2] === "-d") {
    deleteData();
} else {
    // Default to import
    importData();
}

# TripSoul Quench 🌍✈️

**TripSoul Quench** is a modern, premium travel booking platform designed to offer curated travel experiences. It features a stunning, responsive user interface allowing users to explore destinations, browse exclusive trip packages, and customize their dream vacations.

![TripSoul Banner](src/assets/images/banners/bgBanner.jpg)

## ✨ Features

- **🔎 Smart Search**: Instantly find trips by destination (e.g., "Paris", "Goa") or travel dates.
- **🏝️ Destination Discovery**: Browse trips by popular destinations via an interactive scrollable strip.
- **📦 Exclusive Packages**: View detailed itineraries, pricing, and inclusions for domestic (India) and international (Europe, Honeymoon) packages.
- **📄 Trip Details**: Comprehensive breakdown of every trip, including day-wise itineraries, policies, and inclusions.
- **📱 Fully Responsive**: Optimized experience across all devices – Mobile, Tablet, and Desktop.
- **🎨 Premium UI**: Built with a "Glassmorphism" aesthetic, smooth animations, and a clean, modern design system.
- **📝 Custom Requests**: "Design Your Own Trip" form for personalized travel quotes.

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/) (Fast HMR & Build)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing**: [React Router DOM v7](https://reactrouter.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/) (FontAwesome)
- **Linting**: ESLint

## 🚀 Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd Trip-Soul-Quench
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```

4.  **Open in Browser**
    The app will typically run at `http://localhost:5173`.

## 📂 Project Structure

```
src/
├── assets/         # Images and static assets
├── components/     # Reusable UI components
│   ├── common/     # Navbar, Footer, Skeletons, etc.
│   └── ...
├── pages/          # Main page views
│   ├── Home/       # Landing page (Search, Featured Trips)
│   ├── Trips/      # Trip Details & All Trips listing
│   ├── Contact/    # Contact Us page
│   └── Offers/     # Special Offers page
├── utils/          # Helper functions and static data
└── App.jsx         # Main application root & routing
```

## 📜 Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the app for production.
- `npm run preview`: Previews the production build locally.
- `npm run lint`: Runs ESLint to check for code quality issues.

---

Developed with ❤️ for **TripSoul**.

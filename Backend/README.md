# TripSoul Backend

Production-ready backend for the TripSoul travel booking platform, built with Node.js, Express, and MongoDB.

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
  - [Authentication](#authentication)
  - [Destinations](#destinations)
  - [Packages](#packages)
- [Project Structure](#project-structure)

## Features
- **Authentication**: Secure JWT-based auth with HttpOnly cookies.
- **Destinations**: CRUD operations for travel destinations.
- **Packages**: CRUD operations for travel packages.
- **Security**: Rate limiting, XSS protection, NoSQL injection sanitization, Helmet headers.
- **Validation**: Joi-based request validation (if applicable) / Mongoose validation.

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JSON Web Tokens (JWT)
- **Security**: Helmet, xss-clean, express-mongo-sanitize

## Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas)

## Installation

1. **Clone the repository** (if applicable) or navigate to the directory:
   ```bash
   cd server
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## Configuration

Create a `.env` file in the root directory if it doesn't exist. You can use the example below:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/tripsoul
JWT_SECRET=your_super_secret_key_change_me
JWT_ACCESS_EXPIRATION=15m
JWT_REFRESH_EXPIRATION=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

## Running the Application

**Development Mode** (with Nodemon):
```bash
npm run dev
```

**Production Mode**:
```bash
npm start
```

**Seed Database** (optional):
```bash
npm run seed
```

## API Documentation

Base URL: `http://localhost:5000/api`

### Authentication
| Method | Endpoint | Description | Body Parameters |
|:-------|:---------|:------------|:----------------|
| POST   | `/auth/register` | Register new user | `name`, `email`, `password`, `passwordConfirm` |
| POST   | `/auth/login`    | Login user        | `email`, `password` |
| GET    | `/auth/logout`   | Logout user       | - |

### Destinations
| Method | Endpoint | Description | Protected |
|:-------|:---------|:------------|:----------|
| GET    | `/destinations` | Get all destinations | No |
| POST   | `/destinations` | Create destination | Yes (Admin) |
| GET    | `/destinations/:id` | Get single destination | No |
| PATCH  | `/destinations/:id` | Update destination | Yes (Admin) |
| DELETE | `/destinations/:id` | Delete destination | Yes (Admin) |

### Packages
| Method | Endpoint | Description | Protected |
|:-------|:---------|:------------|:----------|
| GET    | `/packages` | Get all packages | No |
| POST   | `/packages` | Create package | Yes (Admin) |
| GET    | `/packages/:id` | Get single package | No |
| PATCH  | `/packages/:id` | Update package | Yes (Admin) |
| DELETE | `/packages/:id` | Delete package | Yes (Admin) |

## Project Structure
```
server/
├── config/         # Configuration files
├── controllers/    # Route controllers (logic)
├── middlewares/    # Express middlewares
├── models/         # Mongoose models
├── routes/         # API routes
├── scripts/        # Utility scripts (seeders, etc.)
├── services/       # Business logic layer
├── utils/          # Utility functions
├── app.js          # Express app setup
└── server.js       # Entry point
```

# ShopVerse - Premium Full Stack E-Commerce Platform

A production-ready, fully dockerized e-commerce application built with React, Node.js, Express, MongoDB, Nginx, Tailwind CSS, and Redux Toolkit.

![Tech Stack](https://img.shields.io/badge/React-18-blue) ![Node.js](https://img.shields.io/badge/Node.js-20-green) ![MongoDB](https://img.shields.io/badge/MongoDB-7-green) ![Docker](https://img.shields.io/badge/Docker-Ready-blue)

## Features

### Frontend
- Stunning animated landing page with glassmorphism effects
- Product shop with search, filters, and pagination
- Product details with image zoom and related products
- Shopping cart and wishlist
- JWT authentication (login/register)
- Checkout with mock payment
- User profile and order history
- Admin dashboard with charts and analytics
- Dark/Light mode toggle
- Fully responsive design
- Toast notifications and skeleton loaders

### Backend
- RESTful API with Express.js
- MongoDB with Mongoose ODM
- JWT authentication with bcrypt
- Product, Order, User, Review, Category APIs
- Admin analytics endpoint
- Mock payment processing

### DevOps
- Fully dockerized with Docker Compose
- Nginx reverse proxy
- MongoDB container with persistent volume
- Production-ready configuration

---

## Project Structure

```
E-COMMERCE/
├── client/                 # React frontend (Vite + Tailwind)
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── store/          # Redux Toolkit store
│   │   └── utils/          # API & helpers
│   ├── Dockerfile
│   └── package.json
├── server/                 # Node.js backend
│   ├── src/
│   │   ├── config/         # Database config
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Auth & error handling
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # API routes
│   │   └── utils/          # Seed & helpers
│   ├── Dockerfile
│   └── package.json
├── nginx/                  # Reverse proxy config
│   ├── nginx.conf
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## Prerequisites

Before running the project, ensure you have installed:

1. **Docker Desktop** - [Download here](https://www.docker.com/products/docker-desktop/)
2. **Git** - [Download here](https://git-scm.com/downloads)

> Docker Desktop includes Docker Compose. No need to install Node.js or MongoDB locally.

---

## Quick Start (Docker)

### Step 1: Clone or navigate to the project

```bash
cd E-COMMERCE
```

### Step 2: Create environment file (optional)

```bash
copy .env.example .env
```

Edit `.env` and change `JWT_SECRET` to a secure random string for production.

### Step 3: Build and start all containers

```bash
docker-compose up --build
```

Wait until all services are running. You should see:
- `ecommerce-mongo` - MongoDB database
- `ecommerce-backend` - Express API server
- `ecommerce-frontend` - React app
- `ecommerce-nginx` - Nginx reverse proxy

### Step 4: Seed the database (first time only)

Open a **new terminal** and run:

```bash
docker-compose --profile seed run --rm seed
```

This creates demo products, categories, and user accounts.

### Step 5: Open the application

Visit **http://localhost** in your browser.

---

## Demo Accounts

| Role  | Email                  | Password  |
|-------|------------------------|-----------|
| Admin | admin@shopverse.com    | admin123  |
| User  | user@shopverse.com     | user123   |

---

## Useful Docker Commands

```bash
# Start all services
docker-compose up --build

# Start in background (detached)
docker-compose up --build -d

# Stop all services
docker-compose down

# Stop and remove volumes (reset database)
docker-compose down -v

# View logs
docker-compose logs -f

# View backend logs only
docker-compose logs -f backend

# Re-seed database
docker-compose --profile seed run --rm seed

# Rebuild a specific service
docker-compose up --build backend
```

---

## API Endpoints

| Method | Endpoint                        | Description          | Auth  |
|--------|---------------------------------|----------------------|-------|
| POST   | /api/auth/register              | Register user        | No    |
| POST   | /api/auth/login                 | Login user           | No    |
| GET    | /api/auth/profile               | Get profile          | Yes   |
| GET    | /api/products                   | List products        | No    |
| GET    | /api/products/:id               | Get product          | No    |
| GET    | /api/categories                 | List categories      | No    |
| POST   | /api/orders                     | Create order         | Yes   |
| GET    | /api/orders/myorders            | User orders          | Yes   |
| GET    | /api/orders/analytics           | Admin analytics      | Admin |
| POST   | /api/payments/create-payment-intent | Mock payment    | Yes   |
| GET    | /api/health                     | Health check         | No    |

---

## Local Development (Without Docker)

### Backend

```bash
cd server
copy .env.example .env
npm install
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs at `http://localhost:3000`, backend at `http://localhost:5000`.

---

## Push to GitHub

### Step 1: Initialize Git repository

```bash
cd E-COMMERCE
git init
```

### Step 2: Add all files

```bash
git add .
git commit -m "Initial commit: Full stack e-commerce platform with Docker"
```

### Step 3: Create a GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Name it `ecommerce-platform` (or any name)
3. Do **NOT** initialize with README (we already have one)
4. Click **Create repository**

### Step 4: Push to GitHub

Replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and repo name:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 5: Authentication

If prompted for credentials:
- **Username**: Your GitHub username
- **Password**: Use a [Personal Access Token](https://github.com/settings/tokens) (not your GitHub password)

Generate a token at: GitHub → Settings → Developer settings → Personal access tokens → Generate new token (classic) → Select `repo` scope.

---

## Deployment Guide

### Production Checklist

1. Change `JWT_SECRET` in `.env` to a strong random string
2. Set up SSL/TLS certificates (Let's Encrypt)
3. Update Nginx config for HTTPS
4. Use a managed MongoDB service (MongoDB Atlas) for production
5. Set up CI/CD pipeline (GitHub Actions)

### Deploy with Docker on VPS

```bash
# On your server (Ubuntu/Debian)
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO
cp .env.example .env
# Edit .env with production values
docker-compose up --build -d
docker-compose --profile seed run --rm seed
```

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, Vite, Tailwind CSS        |
| State      | Redux Toolkit                       |
| Animation  | Framer Motion                       |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB, Mongoose                   |
| Auth       | JWT, bcrypt                         |
| Proxy      | Nginx                               |
| Containers | Docker, Docker Compose              |
| Charts     | Recharts                            |

---

## License

MIT License - Free to use for personal and commercial projects.

---

Built with passion for modern e-commerce experiences.

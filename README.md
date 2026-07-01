# OMNI+A4MP FOOD DELIVERY

**Online Meals Network Interface + AI for Marketplace Platform**

A comprehensive, production-ready AI-powered food delivery web application with multi-role functionality, real-time tracking, and advanced features.

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/AJAY-A4MP-REDDY/OMNI-A4MP-FOOD-DELIVERY.git
cd OMNI-A4MP-FOOD-DELIVERY

# Using Docker Compose (Recommended)
docker-compose up --build

# Frontend: http://localhost:5173
# Backend: http://localhost:5000
# Admin: http://localhost:5173/admin
```

## ✨ Features

### Multi-Role Access
- 👤 **Customer Panel** - Browse, order, track deliveries, rate restaurants
- 🏪 **Restaurant Panel** - Manage menu, orders, and analytics
- 🚗 **Delivery Partner Panel** - Accept orders and real-time tracking
- 👨‍💼 **Admin Dashboard** - Complete system management and analytics

### Core Features
- ✅ AI Food Assistant (OMNI AI) with voice search
- ✅ Real-time order tracking with GPS
- ✅ 100+ food items across 25+ categories
- ✅ Razorpay payment integration + Cash on Delivery
- ✅ Multi-language support (English & Telugu)
- ✅ Dark/Light mode with glassmorphism UI
- ✅ Live WebSocket notifications
- ✅ Ratings, reviews, and recommendations
- ✅ Wishlists, cart, and saved addresses
- ✅ Coupons and promotional management

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, Redux Toolkit |
| **Backend** | Node.js, Express.js, TypeScript, Socket.io |
| **Database** | MongoDB with Mongoose ODM |
| **Authentication** | JWT (JSON Web Tokens) |
| **Payments** | Razorpay API |
| **Maps** | Google Maps API |
| **DevOps** | Docker, Docker Compose |

## 📦 Installation

### Prerequisites
- Node.js v16+
- MongoDB v5+
- Docker & Docker Compose
- Git

### Manual Setup

#### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

#### Frontend
```bash
cd frontend
npm install
echo "VITE_API_URL=http://localhost:5000/api" > .env.local
npm run dev
```

## 🐳 Docker Deployment

```bash
docker-compose up --build
```

## 📚 Documentation

- [Frontend Documentation](./frontend/README.md)
- [Backend Documentation](./backend/README.md)
- [API Reference](./docs/API.md)
- [Database Schema](./docs/DATABASE.md)

## 📄 License

MIT License - See [LICENSE](LICENSE) for details

---

**Made with ❤️ by AJAY-A4MP-REDDY**

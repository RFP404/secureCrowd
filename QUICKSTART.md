# SecureCrowd - Quick Start Guide

## 🚀 Quick Setup Options

### Option 1: Docker Compose (Recommended)

The easiest way to run the entire project:

```bash
docker-compose up --build
```

This will start:
- MongoDB database (http://localhost:27017)
- Backend API (http://localhost:5000)
- Frontend application (http://localhost:3000)

### Option 2: Manual Setup

#### 1. Start MongoDB
```bash
# Using Docker
docker run -d -p 27017:27017 --name securecrowd-db mongo:latest

# Or use local MongoDB installation
mongod
```

#### 2. Start Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```
Backend will run on `http://localhost:5000`

#### 3. Start Frontend
```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```
Frontend will run on `http://localhost:3000`

## 📝 Environment Configuration

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/securecrowd
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_in_production
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SOCKET_URL=http://localhost:5001
```

## 🧪 Test the Application

1. Open http://localhost:3000
2. Register with test credentials:
   - Email: test@example.com
   - Password: password123
   - First Name: John
   - Last Name: Doe
   - Ticket Number: TKT123456
   - Section Code: SECTION-A1 (or any section code you created)

3. Login with your credentials

## 🔧 Project Structure Overview

```
secureCrowd/
├── backend/          # Express API server
├── frontend/         # Next.js React application
├── docker-compose.yml
└── README.md
```

## 📚 Documentation

- [Backend README](./backend/README.md) - Backend setup & API details
- [Frontend README](./frontend/README.md) - Frontend setup & components
- [Main README](./README.md) - Project overview & features

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running and accessible
- Check MONGODB_URI in backend .env
- Default: `mongodb://localhost:27017/securecrowd`

### CORS Error
- Verify CORS_ORIGIN in backend .env matches frontend URL
- Check Socket.io CORS settings in backend/src/index.js

### Port Already in Use
- Change ports in .env files
- Kill existing processes: `lsof -ti:5000,3000 | xargs kill -9`

## 🎯 Next Steps

1. Create initial sections via API or MongoDB CLI
2. Create test users with different roles
3. Test emergency detection by sending messages with keywords
4. Monitor alerts in the security dashboard

## 📞 Support

For issues or questions, refer to the main README.md or check the backend/frontend READMEs for detailed documentation.

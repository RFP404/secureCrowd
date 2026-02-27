# SecureCrowd - Smart Stadium Emergency Communication System

A real-time, AI-powered crowd communication platform designed to enhance safety and coordination inside large stadiums during live events.

## 🎯 Project Overview

SecureCrowd digitally connects spectators based on their seating sections and enables structured communication within those groups. The system incorporates AI-based emergency detection that analyzes messages to identify potential threats and automatically alerts stadium security.

### Key Features

- **Section-based Group Formation**: Automatic assignment to temporary chat groups based on seating sections
- **Real-Time Messaging**: Instant communication within designated groups via WebSockets
- **AI-Driven Emergency Detection**: Analyzes messages to identify potential threats (missing persons, fire, etc.)
- **Alert Escalation**: Automatic notification to security dashboard for rapid response
- **Role-Based Access Control**: Different permissions for spectators, staff, and security
- **Privacy-Focused**: Temporary data storage with automatic cleanup after events
- **Security Dashboard**: Real-time monitoring and response system for security teams

## 📋 Technology Stack

### Frontend
- **Framework**: Next.js 14 / React 18
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Real-Time Communication**: Socket.io
- **Language**: TypeScript

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Real-Time Communication**: Socket.io
- **Authentication**: JWT
- **Security**: bcryptjs for password hashing
- **Validation**: express-validator

## 📁 Project Structure

```
secureCrowd/
├── backend/
│   ├── src/
│   │   ├── config/        # Configuration files (database)
│   │   ├── controllers/   # Request handlers
│   │   ├── middleware/    # Express middleware
│   │   ├── models/        # MongoDB models (User, Message, Alert, Section)
│   │   ├── routes/        # API route definitions
│   │   ├── services/      # Business logic
│   │   └── index.js       # Server entry point
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── frontend/
│   ├── app/
│   │   ├── components/    # Reusable UI components
│   │   ├── context/       # Zustand stores
│   │   ├── pages/         # Page components
│   │   ├── services/      # API & WebSocket services
│   │   ├── utils/         # Utility functions
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Home page
│   ├── styles/            # Global styles & Tailwind config
│   ├── public/            # Static assets
│   ├── package.json
│   ├── .env.local.example
│   ├── tailwind.config.js
│   └── README.md
│
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm
- MongoDB (local or Atlas)
- Git

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# Start development server
npm run dev
```

Backend runs on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.local.example .env.local
# Edit .env.local with your API URLs

# Start development server
npm run dev
```

Frontend runs on `http://localhost:3000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (protected)

### Messages
- `POST /api/messages` - Send message
- `GET /api/messages` - Get section messages
- `GET /api/messages/section/:sectionId` - Get messages by section

### Alerts
- `GET /api/alerts` - Get all alerts
- `GET /api/alerts/:alertId` - Get specific alert
- `POST /api/alerts` - Create new alert
- `PATCH /api/alerts/:alertId` - Update alert status

### Sections
- `GET /api/sections` - Get all sections
- `GET /api/sections/:sectionId` - Get section details
- `POST /api/sections` - Create new section
- `PATCH /api/sections/:sectionId` - Update section status

## 🔌 WebSocket Events

### Client Events
- `join_section` - Join a section chat room
- `send_message` - Send message to section
- `send_alert` - Send emergency alert

### Server Events
- `receive_message` - Incoming message
- `receive_alert` - Incoming alert notification

## 🗄️ Database Models

### User
- Email (unique)
- Password (hashed)
- First/Last Name
- Ticket Number
- Section ID
- Role (spectator, security, staff, admin)
- Created/Updated timestamps

### Message
- Sender ID
- Section ID
- Content
- Emergency flag
- Timestamp
- TTL (24 hours automatic deletion)

### Alert
- Reported by (User ID)
- Section ID
- Type (missing_person, fire, suspicious_activity, etc.)
- Severity (low, medium, high, critical)
- Status (pending, acknowledged, in_progress, resolved)
- AI detection flag
- Resolution details
- Timestamps

### Section
- Section code (unique)
- Description
- Capacity
- Current occupancy
- Level (ground, lower, middle, upper)
- Status (active, closed, evacuation)

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Role-based access control
- CORS configuration
- Input validation & sanitization
- Automatic token expiration
- Protected API endpoints

## 🤖 Emergency Detection

The system includes AI-based message analysis that detects emergency keywords:
- Fire-related terms
- Medical emergencies
- Missing persons
- Suspicious activities
- Crowd crush indicators
- Security threats

Detected messages automatically create high-priority alerts for security teams.

## 📊 Dashboard Features

### User Dashboard
- Section information
- Recent messages
- Active alerts in section
- User statistics

### Security Dashboard
- All emergency alerts
- Alert status tracking
- Section overview
- Response coordination

## 🔄 Real-Time Updates

All real-time communication uses Socket.io:
- Instant message broadcast to section members
- Emergency alert propagation to security team
- Live status updates
- User presence tracking

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📦 Deployment

### Backend Deployment
```bash
cd backend
npm run build
npm start
```

### Frontend Deployment
```bash
cd frontend
npm run build
npm start
```

## 🛠️ Development

### Available Scripts

**Backend**
- `npm run dev` - Start with nodemon
- `npm start` - Start server
- `npm test` - Run tests

**Frontend**
- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit changes (`git commit -m 'Add AmazingFeature'`)
3. Push to branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Support

For support, email support@securecrowd.com or open an issue in the repository.

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [Socket.io Documentation](https://socket.io/docs/)
- [JWT Introduction](https://jwt.io/introduction)

---

**SecureCrowd** - Making stadiums safer, one chat at a time. 🏟️✨
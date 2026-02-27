# SecureCrowd Backend

## Setup

### 1. Install Dependencies
\`\`\`bash
cd backend
npm install
\`\`\`

### 2. Environment Configuration
\`\`\`bash
cp .env.example .env
# Edit .env with your configuration
\`\`\`

### 3. Start MongoDB
\`\`\`bash
mongod
\`\`\`

### 4. Run Development Server
\`\`\`bash
npm run dev
\`\`\`

## API Endpoints

### Authentication
- \`POST /api/auth/register\` - Register new user
- \`POST /api/auth/login\` - User login
- \`GET /api/auth/me\` - Get current user (protected)

### Alerts
- \`GET /api/alerts\` - Get all alerts (protected)
- \`GET /api/alerts/:alertId\` - Get alert by ID (protected)
- \`POST /api/alerts\` - Create alert (protected)
- \`PATCH /api/alerts/:alertId\` - Update alert status (protected)

### Messages
- \`GET /api/messages\` - Get section messages (protected)
- \`POST /api/messages\` - Send message (protected)
- \`GET /api/messages/section/:sectionId\` - Get messages by section (protected)

### Sections
- \`GET /api/sections\` - Get all sections (protected)
- \`GET /api/sections/:sectionId\` - Get section details (protected)
- \`POST /api/sections\` - Create section (protected)
- \`PATCH /api/sections/:sectionId\` - Update section status (protected)

## WebSocket Events

### Server-side
- \`connection\` - User connects
- \`join_section\` - User joins a section room
- \`send_message\` - Send message to section
- \`send_alert\` - Send emergency alert
- \`disconnect\` - User disconnects

## Features
- JWT-based authentication
- Real-time messaging with Socket.io
- AI-based emergency detection
- Section-based group chat
- Alert management and escalation
- Temporary message storage (TTL: 24 hours)

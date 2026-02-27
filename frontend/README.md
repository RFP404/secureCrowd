# SecureCrowd Frontend

## Setup

### 1. Install Dependencies
\`\`\`bash
cd frontend
npm install
\`\`\`

### 2. Environment Configuration
\`\`\`bash
cp .env.local.example .env.local
# Edit .env.local with your configuration
\`\`\`

### 3. Run Development Server
\`\`\`bash
npm run dev
\`\`\`

The application will be available at \`http://localhost:3000\`

## Project Structure

- \`app/\` - Next.js app directory
  - \`pages/\` - Page components
  - \`components/\` - Reusable UI components
  - \`services/\` - API and WebSocket services
  - \`context/\` - Zustand stores for state management
  - \`utils/\` - Utility functions
- \`styles/\` - Global CSS and Tailwind configuration
- \`public/\` - Static assets

## Key Features

- User authentication (register/login)
- Real-time messaging in section chat
- Emergency alert system
- Dashboard with statistics
- Security team dashboard
- Responsive design with Tailwind CSS

## Environment Variables

- \`NEXT_PUBLIC_API_URL\` - Backend API URL
- \`NEXT_PUBLIC_SOCKET_URL\` - WebSocket server URL
- \`NEXT_PUBLIC_APP_NAME\` - Application name

## Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm start\` - Start production server
- \`npm run lint\` - Run ESLint

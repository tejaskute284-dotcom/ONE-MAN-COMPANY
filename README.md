# OneManCompany Project

This project consists of a Node.js/Express backend and a React/Vite frontend.

## Features
1. AI Chat Bot
2. Marketing AI
3. Finance Manager
4. Client Relations
5. Strategy Advisor
6. Content Studio
7. Analytics Hub
8. Email Assistant
9. Task Planner

## Prerequisites
- Node.js
- MongoDB (Must be running locally on port 27017)

## Setup

### Backend
1. Navigate to `server` directory: `cd server`
2. Install dependencies: `npm install`
3. Create `.env` file (already created)
4. Start server: `npm run dev` (Runs on port 5000)

### Frontend
1. Navigate to `client` directory: `cd client`
2. Install dependencies: `npm install`
3. Start client: `npm run dev` (Runs on port 5173 or similar)

## Notes
- The AI features currently use a simulation service (`utils/aiService.js`). To use real AI, integrate OpenAI API in `controllers/aiController.js`.
- If MongoDB is not running, the backend will fail to connect.

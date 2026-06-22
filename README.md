# Mini CRM Opportunity Tracker

A full-stack MERN web application that allows users to manage a shared CRM-style sales opportunity pipeline.

## Features
- User Authentication (Register/Login) with JWT and bcrypt.
- Create, Read, Update, Delete (CRUD) Sales Opportunities.
- Ownership-based authorization (users can only edit/delete their own opportunities).
- Responsive UI using React and Tailwind CSS.
- RESTful APIs using Node.js and Express.

## Tech Stack
- **Frontend**: React (Vite), React Router, Axios, Tailwind CSS
- **Backend**: Node.js, Express, MongoDB (Mongoose), JSON Web Tokens (JWT)

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB URI (local or Atlas)

### Backend Setup
1. Navigate to the `backend` directory: `cd backend`
2. Install dependencies: `npm install`
3. Create a `.env` file based on `.env.example` (or configure your own):
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   NODE_ENV=development
   ```
4. Start the server: `npm run dev`

### Frontend Setup
1. Navigate to the `frontend` directory: `cd frontend`
2. Install dependencies: `npm install`
3. Create a `.env` file with the API URL:
   ```env
   VITE_API_URL=http://localhost:5000
   ```
4. Start the development server: `npm run dev`

## Deployment Guidelines
- **Backend**: Can be deployed to Render, Railway, or Heroku. Ensure you add your environment variables to the hosting provider's dashboard. Update the frontend `VITE_API_URL` to point to the deployed backend URL.
- **Frontend**: Can be deployed to Vercel or Netlify. Add `VITE_API_URL` to the environment variables on Vercel/Netlify.
- **Database**: Use MongoDB Atlas for a cloud-hosted database.

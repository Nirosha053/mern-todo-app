# MERN To-Do List

Requirements: Node.js 18+ and MongoDB (local, or Atlas).

## 1. Backend (terminal 1)
    cd backend
    npm install
    npm run dev
Expected: "MongoDB connected" and "Server running on port 5000".

Edit `backend/.env` if needed:
- Local MongoDB:  MONGO_URI=mongodb://127.0.0.1:27017/todo_app
- Atlas:          MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/todo_app?retryWrites=true&w=majority
  (URL-encode special characters in the password; whitelist your IP in Atlas Network Access)

## 2. Frontend (terminal 2)
    cd frontend
    npm install
    npm run dev
Open http://localhost:5173

If you change frontend/.env, restart `npm run dev`.

## API
- POST   /api/tasks       create
- GET    /api/tasks       list all
- GET    /api/tasks/:id   get one
- PUT    /api/tasks/:id   update (title and/or completed)
- DELETE /api/tasks/:id   delete

## How frontend talks to backend
React uses Axios (src/services/api.js) to send HTTP requests with JSON to the Express API.
Express routes -> controllers -> Mongoose model -> MongoDB, and the JSON response comes back to React,
which updates its state and re-renders the list. CORS is enabled in backend/server.js so port 5173 can call port 5000.

## Troubleshooting
- MongoDB connection error: MongoDB not running or wrong MONGO_URI.
- Red error in the app: backend not running or VITE_API_URL wrong.
- Port 5000 busy (macOS AirPlay): change PORT in backend/.env and VITE_API_URL in frontend/.env.

# mern-backend-angular-frontend

🚀 MEAN Stack Professional Demo

A production-ready full-stack application built using:

⚡ Node.js + Express (Backend)
🌐 AngularJS (Frontend)
🍃 MongoDB (Database)
🔗 REST API Integration

This project demonstrates a complete frontend-backend connection with a modern UI and structured API handling.

📌 Features

✅ Professional Express server UI
✅ MongoDB database connection
✅ REST API with JSON response
✅ AngularJS frontend with API integration
✅ Loading states & toast notifications
✅ Clean glassmorphism UI
✅ Fully working full-stack demo

🏗️ Project Structure
project-root/
│
├── backend/
│   ├── server.js
│   ├── package.json
│
├── frontend/
│   ├── index.html
│   ├── app.js
│
└── README.md


⚙️ Backend Setup
1️⃣ Navigate to backend folder
cd backend
2️⃣ Initialize project
npm init -y
3️⃣ Install dependencies
npm install express cors mongoose nodemon
4️⃣ Run server
npx nodemon server.js

✅ Server will run at:

http://localhost:5000

🔗 Backend API Endpoints
Root Endpoint
GET /

👉 Returns beautiful server status UI

Test API
GET /test

Response:

{
  "success": true,
  "message": "MERN BACKEND IS CONNECTED SUCCESSFULLY"
}


🌐 Frontend Setup
1️⃣ Open frontend folder
cd frontend
2️⃣ Run using Live Server
Right click on index.html
Click "Go Live"

🎯 Frontend Functionality
Click "Get Message" button

Angular calls backend API:
http://localhost:5000/test
Displays response dynamically

🔄 Full Flow
Frontend (AngularJS)
        ↓
HTTP Request
        ↓
Node.js + Express Server
        ↓
MongoDB Connection
        ↓
JSON Response
        ↓
Frontend Display
🧠 Tech Stack

Technology	Usage
Node.js	Backend Runtime
Express.js	API Server
MongoDB	Database
Mongoose	ODM
AngularJS	Frontend Framework
CORS	Cross-Origin Requests 


⚠️ Important Notes
Make sure MongoDB is running locally:
mongod
Default DB:
mongodb://127.0.0.1:27017/mern_demo
Backend must be running before frontend

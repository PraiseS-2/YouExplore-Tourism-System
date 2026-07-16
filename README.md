# 🌍 YouExplore – Tourism and Events Management System for Nigerian Cities

A modern full-stack Tourism and Events Management System developed as a final-year Computer Science project.

The system helps users discover tourist attractions, explore upcoming events, receive personalized recommendations using a rule-based recommendation engine, save favourite destinations, and manage tourism data through an administrative dashboard.

---

## 📖 Project Title

**Design and Implementation of a Tourism and Events Management System with Rule-Based Recommendation for Nigerian Cities**

---

## ✨ Features

### User Features

- User Registration & Login
- JWT Authentication
- User Dashboard
- Browse Tourist Attractions
- View Attraction Details
- Browse Events
- Rule-Based Recommendation System
- Recommendation History
- Save & Unsave Destinations
- Reviews & Ratings
- User Profile

---

### Admin Features

- Admin Dashboard
- Manage Attractions
- Manage Events
- View Registered Users
- Create, Update and Delete Records
- Role-Based Access Control

---

## 🧠 Recommendation Engine

The recommendation system uses a **rule-based algorithm** that recommends attractions based on:

- Preferred City
- Preferred Tourism Category
- User Interests

Unlike machine learning models, the recommendation engine follows predefined rules to provide personalized tourism suggestions.

---

## 🛠️ Technology Stack

### Frontend

- Next.js
- React.js
- Tailwind CSS
- Axios
- Lucide React

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

### Database

- MongoDB Atlas

---

## 📂 Project Structure

```
TourismAIProject
│
├── backend
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── data
│   ├── scripts
│   └── server.js
│
├── frontend-final
│   ├── app
│   ├── components
│   ├── context
│   ├── lib
│   ├── public
│   └── styles
│
└── README.md
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/YouExplore-Tourism-System.git
```

---

### Backend

```bash
cd backend
npm install
npm start
```

---

### Frontend

```bash
cd frontend-final
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Create a `.env.local` file inside `frontend-final`.

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## 📸 System Screenshots

- Home Page
- Attractions Page
- Attraction Details
- Events Page
- Recommendation Page
- Recommendation Results
- User Dashboard
- Profile
- Saved Destinations
- Admin Dashboard

---

## Future Improvements

- AI-powered recommendation engine
- Online hotel booking
- Flight booking
- Payment integration
- Interactive maps
- Weather forecasting
- Multi-language support

---

## 👨‍💻 Author

Praisegod Akokadike

Bachelor of Science (B.Sc.) Computer Science

Final Year Project

2026

---

## 📄 License

This project was developed strictly for educational purposes as a final-year undergraduate project.

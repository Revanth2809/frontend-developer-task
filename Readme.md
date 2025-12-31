# Scalable Web App with Authentication & Dashboard

This project is a full-stack web application built as part of an internship assignment.  
It includes secure authentication, a user dashboard, and CRUD operations on tasks with a clean and responsive UI.

---

##  Features

###  Authentication
- User Registration & Login
- JWT-based authentication
- Password hashing using bcrypt
- Protected routes (Dashboard accessible only after login)

###  Dashboard
- Add, edit, delete tasks
- Search tasks by title
- User-specific data (each user sees only their tasks)
- Logout functionality

###  UI / UX
- Built using React + Tailwind CSS
- Clean, modern, and responsive design
- Card-based layout for better readability

---

## 🛠 Tech Stack

### Frontend
- React.js (Vite)
- Tailwind CSS
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs

---

##  Project Structure

frontend/
├── src/
│ ├── pages/
│ ├── components/
│ ├── context/
│ ├── layout/
│ └── services/
backend/
├── models/
├── routes/
├── middleware/
└── server.js
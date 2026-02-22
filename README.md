# 📝 Notes API

## 📌 Project Overview
**Notes API** is a backend learning project built using Node.js and Express.js to understand REST API development and CRUD operations.

This project allows users to create, view, update, and delete notes through API endpoints. It was developed as a hands-on experiment to learn backend architecture, routing, and request handling.

---

## 🚀 Features
✅ Create a new note  
✅ Fetch all notes  
✅ Update an existing note  
✅ Delete a note  
✅ RESTful API structure  

---

## 🛠 Tech Stack
- Node.js
- Express.js
- JavaScript
- REST API
- Postman (API Testing)

---

## 📂 Project Structure
```
Notes_API
│
├── src
│ ├── db
│ │ └── db.js
│ ├── models
│ │ └── note.model.js
│ └── app.js
│
├── server.js
├── package.json
└── .gitignore
```

---

## ⚙️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | /notes   | Create a new note |
| GET    | /notes   | Get all notes |
| PATCH  | /notes/:id | Update a note |
| DELETE | /notes/:id | Delete a note |

---

## ▶️ How to Run Locally

### 1️⃣ Clone Repository
```
git clone https://github.com/monikadoguparthi/Notes_API.git
```

### 2️⃣ Install Dependencies
```
npm install
```

### 3️⃣ Start Server
```
node server.js
```

Server runs at:
```
http://localhost:3000
```

# Quiz Builder

A full-stack web application for creating and managing quizzes with different question types.

---

## Features

* Create quizzes with multiple question types:

  * Boolean (True / False)
  * Input (text answer)
  * Checkbox (multiple answers)
* View all quizzes
* View quiz details
* Delete quizzes

---

## Tech Stack

### Backend

* Node.js
* Express.js
* TypeScript
* PostgreSQL
* Sequelize

### Frontend

* React
* TypeScript
* Vite

---

## Project Structure

```
quiz-builder/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── models/
│   │   └── config/
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   └── types.ts
│   └── package.json
└── README.md
```

---

## Setup

### 1. Clone repository

```
git clone https://github.com/Andrew17-2006/quiz-builder.git
cd quiz-builder
```

---

## Backend

### Install dependencies

```
cd backend
npm install
```

### Create `.env`

```
DB_NAME=quiz
DB_USER=postgres
DB_PASS=your_password
DB_HOST=localhost
DB_PORT=5432
```

### Run backend

```
npm run dev
```

Backend runs on:
http://localhost:3001

---

## Frontend

### Install dependencies

```
cd frontend
npm install --include=optional
```

### Run frontend

```
npm run dev
```

Frontend runs on:
http://localhost:5173

---

## API Endpoints

* `POST /quizzes` – create quiz
* `GET /quizzes` – get all quizzes
* `GET /quizzes/:id` – get quiz details
* `DELETE /quizzes/:id` – delete quiz

---

## Example Request

```
POST /quizzes
```

```
{
  "title": "Test quiz",
  "questions": [
    {
      "type": "boolean",
      "question": "Is sky blue?",
      "options": [
        { "text": "Yes", "isCorrect": true },
        { "text": "No", "isCorrect": false }
      ]
    }
  ]
}
```

# Student Exam Module (React + Node/Express + MongoDB)

Fast, minimal full-stack implementation that matches the Fresher Selection Project brief: student-side auth, randomized MCQs, timer with auto-submit, score calc, and result page.

## Stack choice (Option 1)
- Frontend: React (Vite)
- Backend: Node.js + Express
- Database: MongoDB

## 1) Prereqs
- Node.js 18+ and npm
- MongoDB running locally (or a cloud URI)  
- Two terminals (one for server, one for client)

## 2) Setup — Backend
```bash
cd server
cp .env.example .env
# edit .env to set MONGO_URI and JWT_SECRET
npm install
npm run seed     # loads 10 sample questions
npm run dev
```
API runs by default at `http://localhost:$5000`.

## 3) Setup — Frontend
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Open the printed URL (e.g., `http://localhost:5173`).

## 4) How to Use (end-to-end in minutes)
1. Register a user.
2. Login to receive a JWT (stored in localStorage by the app).
3. Hit "Start Exam" — the app calls **GET /api/exam/start?count=10** to fetch randomized questions (without answers) and starts a 30-minute countdown.
4. Navigate with Next/Previous. Select an option per question.
5. Click Submit, or let the timer hit 00:00 to auto-submit.
6. Server computes your score and returns a breakdown. The UI shows the score and total.

## 5) Security and Notes
- JWT signed with `JWT_SECRET` (2h expiry).
- Passwords hashed using bcrypt.
- Questions never include correct answers to the client.
- Result persisted as an `ExamAttempt` for auditing.

## 6) Curl quick tests (no UI)
1) Register:
```bash
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d '{
  "name": "Test User",
  "email": "test@example.com",
  "password": "pass1234"
}'
```
2) Login (returns token):
```bash
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d '{
  "email": "test@example.com",
  "password": "pass1234"
}'
```
Copy `token` from response to `$TOKEN`.

3) Start exam:
```bash
curl -H "Authorization: Bearer $TOKEN" http://localhost:5000/api/exam/start?count=5
```
4) Submit exam (replace IDs and indices with your choices):
```bash
curl -X POST http://localhost:5000/api/exam/submit   -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json"   -d '{
    "answers": [{"questionId":"<id1>","selectedIndex":1}, {"questionId":"<id2>","selectedIndex":0}],
    "durationSec": 120
  }'
```

## 7) Folder structure
```
fullstack-exam-app/
├── server
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── models/
│   │   ├── User.js
│   │   ├── Question.js
│   │   └── ExamAttempt.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── exam.js
│   ├── middleware/
│   │   └── auth.js
│   └── seed/
│       └── seedQuestions.js
└── client
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── .env.example
    └── src/
        ├── main.jsx
        ├── api.js
        └── pages/
            ├── App.jsx
            ├── Login.jsx
            ├── Register.jsx
            ├── Exam.jsx
            └── Result.jsx
```

## 8) Postman
Import `postman_collection.json` from the repository root.

## 9) Notes for the reviewer
- Student-side only, no admin UI.
- Clean, modular Express routes.
- React app uses basic hooks/state; no external state libs to keep it lean.
- Timer and auto-submit implemented on client; scoring on server.

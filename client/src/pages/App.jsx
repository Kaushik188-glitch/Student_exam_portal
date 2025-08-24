import React from 'react'
import { useNavigate } from 'react-router-dom'
import { getToken, clearToken } from '../api.js'

export default function App() {
  const nav = useNavigate();
  const token = getToken();
  const goExam = () => nav('/exam');
  const goLogin = () => nav('/login');
  const goRegister = () => nav('/register');

  return (
    <div className="container">
      <div className="card">
        <h2>Student Exam Module</h2>
        <div className="space"></div>
        <p className="muted">Login, start the exam, answer MCQs, auto-submit on timer end, and view your score.</p>
        <div className="space"></div>
        <div className="nav">
          {!token && <button className="primary" onClick={goLogin}>Login</button>}
          {!token && <button onClick={goRegister}>Register</button>}
          {token && <button className="primary" onClick={goExam}>Start Exam</button>}
          {token && <button className="ghost" onClick={() => { clearToken(); location.reload(); }}>Logout</button>}
        </div>
        <div className="space"></div>
        <p className="badge">Tech: React + Express + MongoDB</p>
      </div>
    </div>
  )
}

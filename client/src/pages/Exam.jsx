import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, getToken } from '../api.js'

function formatTime(s) {
  const m = Math.floor(s / 60).toString().padStart(2, '0')
  const sec = (s % 60).toString().padStart(2, '0')
  return `${m}:${sec}`
}

export default function Exam() {
  const nav = useNavigate()
  const token = getToken()
  const [questions, setQuestions] = useState([])
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState({}) // qid -> selectedIndex
  const [timeLeft, setTimeLeft] = useState(30 * 60)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [auto, setAuto] = useState(false)

  useEffect(() => {
    if (!token) { nav('/login'); return }
    ;(async () => {
      try {
        const data = await api('/api/exam/start?count=10', { token })
        setQuestions(data.questions || [])
        setTimeLeft(data.durationSec || 30*60)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    })()
  }, [token])

  useEffect(() => {
    if (loading) return
    if (timeLeft <= 0) { setAuto(true); submit() ; return }
    const t = setTimeout(() => setTimeLeft(tl => tl - 1), 1000)
    return () => clearTimeout(t)
  }, [timeLeft, loading])

  const current = questions[idx]

  const choose = (qId, i) => setAnswers(prev => ({ ...prev, [qId]: i }))

  const submit = async () => {
    try {
      const payload = { answers: Object.entries(answers).map(([questionId, selectedIndex]) => ({ questionId, selectedIndex })), durationSec: (30*60 - timeLeft) }
      const data = await api('/api/exam/submit', { method: 'POST', body: payload, token })
      sessionStorage.setItem('result', JSON.stringify(data))
      nav('/result')
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <div className="container"><div className="card"><p>Loading questions…</p></div></div>

  if (error) return <div className="container"><div className="card"><p className="badge">{error}</p></div></div>

  if (!current) return <div className="container"><div className="card"><p>No questions available.</p></div></div>

  return (
    <div className="container">
      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h3>Exam</h3>
          <div className="timer badge">{formatTime(timeLeft)}</div>
        </div>
        <div className="space"></div>
        <div>
          <div className="muted">Question {idx + 1} of {questions.length}</div>
          <h4>{current.text}</h4>
          <div className="grid">
            {current.options.map((opt, i) => (
              <div key={i}
                className={'option ' + ((answers[current._id] === i) ? 'selected' : '')}
                onClick={() => choose(current._id, i)}>
                {opt}
              </div>
            ))}
          </div>
        </div>
        <div className="space"></div>
        <div className="nav">
          <button onClick={() => setIdx(i => Math.max(0, i - 1))} disabled={idx === 0}>Previous</button>
          {idx < questions.length - 1 ? (
            <button className="primary" onClick={() => setIdx(i => Math.min(questions.length - 1, i + 1))}>Next</button>
          ) : (
            <button className="primary" onClick={submit}>{auto ? 'Auto-submitting…' : 'Submit Exam'}</button>
          )}
        </div>
      </div>
    </div>
  )
}

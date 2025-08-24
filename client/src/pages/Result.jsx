import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Result() {
  const nav = useNavigate()
  const data = JSON.parse(sessionStorage.getItem('result') || '{}')
  const back = () => { sessionStorage.removeItem('result'); nav('/') }

  if (!data || !data.total) {
    return <div className="container"><div className="card"><p>No result yet.</p></div></div>
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Result</h2>
        <p className="muted">Score: <b>{data.score}</b> / {data.total}</p>
        <div className="space"></div>
        <button className="primary" onClick={back}>Home</button>
      </div>
    </div>
  )
}

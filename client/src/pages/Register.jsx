import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api.js'

export default function Register() {
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [ok, setOk] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await api('/api/auth/register', { method: 'POST', body: { name, email, password } })
      setOk(true)
      setTimeout(() => nav('/login'), 800)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Register</h2>
        <form onSubmit={submit}>
          <div className="grid">
            <input placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} required />
            <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
            <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            <button className="primary">Create Account</button>
          </div>
        </form>
        {ok && (<><div className="space"></div><div className="badge">Registered. Redirecting to login…</div></>)}
        {error && (<><div className="space"></div><div className="badge">{error}</div></>)}
      </div>
    </div>
  )
}

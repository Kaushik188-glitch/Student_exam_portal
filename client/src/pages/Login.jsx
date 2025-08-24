import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, saveToken } from '../api.js'

export default function Login() {
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await api('/api/auth/login', { method: 'POST', body: { email, password } })
      saveToken(data.token)
      nav('/exam')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>
        <form onSubmit={submit}>
          <div className="grid">
            <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
            <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            <button className="primary" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
          </div>
        </form>
        {error && (<><div className="space"></div><div className="badge">{error}</div></>)}
      </div>
    </div>
  )
}

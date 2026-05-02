import { useState } from 'react'
import './Login.css'

type Props = { onLogin: (user: UserAccount) => void }

export type UserAccount = {
  username: string
  role: string
  avatar: string
  color: string
}

const USERS: (UserAccount & { password: string })[] = [
  { username: 'admin',     password: 'admin123',    role: 'Administrator',     avatar: '👨‍💼', color: '#3b82f6' },
  { username: 'operator',  password: 'oper456',     role: 'Traffic Operator',  avatar: '🚦', color: '#10b981' },
  { username: 'analyst',   password: 'analyst789',  role: 'Data Analyst',      avatar: '📊', color: '#8b5cf6' },
  { username: 'viewer',    password: 'view000',     role: 'Read-only Viewer',  avatar: '👁',  color: '#f59e0b' },
]

export default function Login({ onLogin }: Props) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [showPass, setShowPass] = useState(false)

  const fillUser = (u: typeof USERS[0]) => {
    setUsername(u.username)
    setPassword(u.password)
    setError('')
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    if (!username || !password) { setError('Please fill in both fields.'); return }
    setLoading(true)
    setTimeout(() => {
      const match = USERS.find(u => u.username === username && u.password === password)
      if (match) {
        onLogin({ username: match.username, role: match.role, avatar: match.avatar, color: match.color })
      } else {
        setError('Wrong credentials. Click a user below to auto-fill.')
        setLoading(false)
      }
    }, 700)
  }

  return (
    <div className="lp-root">
      {/* ── Animated background ── */}
      <div className="lp-bg">
        <div className="particle p1"/><div className="particle p2"/>
        <div className="particle p3"/><div className="particle p4"/>
        <div className="particle p5"/><div className="particle p6"/>
        <div className="particle p7"/><div className="particle p8"/>

        <div className="road-top"/><div className="road-mid"/><div className="road-bot"/>

        {/* Top road L→R */}
        <svg className="moving-car c1" viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="25" width="100" height="22" rx="6" fill="#3b82f6"/>
          <path d="M25 25 L35 10 L85 10 L95 25 Z" fill="#60a5fa"/>
          <rect x="38" y="13" width="18" height="10" rx="2" fill="#bfdbfe"/>
          <rect x="62" y="13" width="18" height="10" rx="2" fill="#bfdbfe"/>
          <circle cx="30" cy="47" r="8" fill="#1e293b"/><circle cx="30" cy="47" r="4" fill="#cbd5e1"/>
          <circle cx="90" cy="47" r="8" fill="#1e293b"/><circle cx="90" cy="47" r="4" fill="#cbd5e1"/>
          <rect x="10" y="30" width="8" height="5" rx="2" fill="#fde68a"/>
        </svg>
        <svg className="moving-car c2" viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="25" width="100" height="22" rx="6" fill="#8b5cf6"/>
          <path d="M25 25 L35 10 L85 10 L95 25 Z" fill="#a78bfa"/>
          <rect x="38" y="13" width="18" height="10" rx="2" fill="#ede9fe"/>
          <rect x="62" y="13" width="18" height="10" rx="2" fill="#ede9fe"/>
          <circle cx="30" cy="47" r="8" fill="#1e293b"/><circle cx="30" cy="47" r="4" fill="#cbd5e1"/>
          <circle cx="90" cy="47" r="8" fill="#1e293b"/><circle cx="90" cy="47" r="4" fill="#cbd5e1"/>
          <rect x="10" y="30" width="8" height="5" rx="2" fill="#fde68a"/>
        </svg>
        <svg className="moving-bike b1" viewBox="0 0 80 50" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="35" r="12" fill="none" stroke="#38bdf8" strokeWidth="3"/>
          <circle cx="18" cy="35" r="4" fill="#94a3b8"/>
          <circle cx="62" cy="35" r="12" fill="none" stroke="#38bdf8" strokeWidth="3"/>
          <circle cx="62" cy="35" r="4" fill="#94a3b8"/>
          <line x1="18" y1="35" x2="40" y2="12" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="40" y1="12" x2="62" y2="35" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="40" y1="12" x2="40" y2="35" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M35 12 L45 12 L47 6 L33 6 Z" fill="#3b82f6"/>
        </svg>

        {/* Mid road R→L */}
        <svg className="moving-car c3" viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="25" width="100" height="22" rx="6" fill="#ef4444"/>
          <path d="M25 25 L35 10 L85 10 L95 25 Z" fill="#f87171"/>
          <rect x="38" y="13" width="18" height="10" rx="2" fill="#fee2e2"/>
          <rect x="62" y="13" width="18" height="10" rx="2" fill="#fee2e2"/>
          <circle cx="30" cy="47" r="8" fill="#1e293b"/><circle cx="30" cy="47" r="4" fill="#cbd5e1"/>
          <circle cx="90" cy="47" r="8" fill="#1e293b"/><circle cx="90" cy="47" r="4" fill="#cbd5e1"/>
          <rect x="102" y="30" width="8" height="5" rx="2" fill="#fca5a5"/>
        </svg>
        <svg className="moving-bike b2" viewBox="0 0 80 50" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="35" r="12" fill="none" stroke="#fbbf24" strokeWidth="3"/>
          <circle cx="18" cy="35" r="4" fill="#94a3b8"/>
          <circle cx="62" cy="35" r="12" fill="none" stroke="#fbbf24" strokeWidth="3"/>
          <circle cx="62" cy="35" r="4" fill="#94a3b8"/>
          <line x1="18" y1="35" x2="40" y2="12" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="40" y1="12" x2="62" y2="35" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="40" y1="12" x2="40" y2="35" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M35 12 L45 12 L47 6 L33 6 Z" fill="#f59e0b"/>
        </svg>
        <svg className="moving-car c4" viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="25" width="100" height="22" rx="6" fill="#10b981"/>
          <path d="M25 25 L35 10 L85 10 L95 25 Z" fill="#34d399"/>
          <rect x="38" y="13" width="18" height="10" rx="2" fill="#d1fae5"/>
          <rect x="62" y="13" width="18" height="10" rx="2" fill="#d1fae5"/>
          <circle cx="30" cy="47" r="8" fill="#1e293b"/><circle cx="30" cy="47" r="4" fill="#cbd5e1"/>
          <circle cx="90" cy="47" r="8" fill="#1e293b"/><circle cx="90" cy="47" r="4" fill="#cbd5e1"/>
          <rect x="102" y="30" width="8" height="5" rx="2" fill="#6ee7b7"/>
        </svg>

        {/* Bottom road L→R bounce */}
        <svg className="moving-car c5" viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="25" width="100" height="22" rx="6" fill="#f59e0b"/>
          <path d="M25 25 L35 10 L85 10 L95 25 Z" fill="#fbbf24"/>
          <rect x="38" y="13" width="18" height="10" rx="2" fill="#fef3c7"/>
          <rect x="62" y="13" width="18" height="10" rx="2" fill="#fef3c7"/>
          <circle cx="30" cy="47" r="8" fill="#1e293b"/><circle cx="30" cy="47" r="4" fill="#cbd5e1"/>
          <circle cx="90" cy="47" r="8" fill="#1e293b"/><circle cx="90" cy="47" r="4" fill="#cbd5e1"/>
          <rect x="10" y="30" width="8" height="5" rx="2" fill="#fde68a"/>
        </svg>
        <svg className="moving-bike b3" viewBox="0 0 80 50" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="35" r="12" fill="none" stroke="#a78bfa" strokeWidth="3"/>
          <circle cx="18" cy="35" r="4" fill="#94a3b8"/>
          <circle cx="62" cy="35" r="12" fill="none" stroke="#a78bfa" strokeWidth="3"/>
          <circle cx="62" cy="35" r="4" fill="#94a3b8"/>
          <line x1="18" y1="35" x2="40" y2="12" stroke="#8b5cf6" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="40" y1="12" x2="62" y2="35" stroke="#8b5cf6" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="40" y1="12" x2="40" y2="35" stroke="#8b5cf6" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M35 12 L45 12 L47 6 L33 6 Z" fill="#8b5cf6"/>
        </svg>
        <svg className="moving-car c6" viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="25" width="100" height="22" rx="6" fill="#06b6d4"/>
          <path d="M25 25 L35 10 L85 10 L95 25 Z" fill="#22d3ee"/>
          <rect x="38" y="13" width="18" height="10" rx="2" fill="#cffafe"/>
          <rect x="62" y="13" width="18" height="10" rx="2" fill="#cffafe"/>
          <circle cx="30" cy="47" r="8" fill="#1e293b"/><circle cx="30" cy="47" r="4" fill="#cbd5e1"/>
          <circle cx="90" cy="47" r="8" fill="#1e293b"/><circle cx="90" cy="47" r="4" fill="#cbd5e1"/>
          <rect x="10" y="30" width="8" height="5" rx="2" fill="#fde68a"/>
        </svg>
      </div>

      {/* ── Login card ── */}
      <div className="lp-card">
        <div className="lp-card-top">
          <div className="lp-icon">🚦</div>
          <h1>TrafficFlow AI</h1>
          <p>Predictive Analytics Traffic Congestion Management</p>
        </div>

        {/* Quick-select users */}
        <div className="lp-users-label">Quick Login — select a user</div>
        <div className="lp-user-grid">
          {USERS.map(u => (
            <button
              key={u.username}
              type="button"
              className={`lp-user-btn ${username === u.username ? 'selected' : ''}`}
              style={{ '--user-color': u.color } as React.CSSProperties}
              onClick={() => fillUser(u)}
            >
              <span className="lp-user-avatar">{u.avatar}</span>
              <span className="lp-user-name">{u.username}</span>
              <span className="lp-user-role">{u.role}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="lp-form">
          <div className="lp-field">
            <label htmlFor="un">Username</label>
            <input
              id="un"
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={e => { setUsername(e.target.value); setError('') }}
              autoComplete="username"
            />
          </div>
          <div className="lp-field">
            <label htmlFor="pw">Password</label>
            <div className="pw-wrap">
              <input
                id="pw"
                type={showPass ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={e => { setPassword(e.target.value); setError('') }}
                autoComplete="current-password"
              />
              <button type="button" className="pw-toggle" onClick={() => setShowPass(s => !s)}>
                {showPass ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          {error && <div className="lp-error">⚠ {error}</div>}

          <button type="submit" className="lp-btn" disabled={loading}>
            {loading ? '⏳ Signing in...' : 'Sign In →'}
          </button>
        </form>

        <div className="lp-stats">
          <div className="lp-stat"><strong>17,465</strong><span>Vehicles</span></div>
          <div className="lp-stat"><strong>94.2%</strong><span>ML Accuracy</span></div>
          <div className="lp-stat"><strong>8</strong><span>Zones</span></div>
        </div>
      </div>
    </div>
  )
}

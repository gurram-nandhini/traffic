import { useEffect, useMemo, useState } from 'react'
import './App.css'
import Login, { type UserAccount } from './Login'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

type CongestionLevel = 'low' | 'medium' | 'high'
type AlertLevel = 'critical' | 'warning' | 'info'

type Zone = {
  name: string
  vehicles: number
  speedKmph: number
  level: CongestionLevel
}

type Alert = {
  level: AlertLevel
  location: string
  message: string
  ago: string
}

type Recommendation = {
  from: string
  to: string
  currentRoute: string
  suggestedRoute: string
  savedMinutes: number
}

const initialZones: Zone[] = [
  { name: 'Downtown Core', vehicles: 2847, speedKmph: 15, level: 'high' },
  { name: 'Tech Park', vehicles: 1523, speedKmph: 28, level: 'medium' },
  { name: 'Industrial Zone', vehicles: 892, speedKmph: 45, level: 'low' },
  { name: 'Shopping District', vehicles: 3105, speedKmph: 12, level: 'high' },
  { name: 'Residential North', vehicles: 567, speedKmph: 42, level: 'medium' },
  { name: 'University Area', vehicles: 1876, speedKmph: 25, level: 'medium' },
  { name: 'Airport Road', vehicles: 2134, speedKmph: 32, level: 'medium' },
  { name: 'Highway Junction', vehicles: 4521, speedKmph: 18, level: 'high' },
]

const initialAlerts: Alert[] = [
  { level: 'critical', location: 'Tech Park', message: 'Accident reported - Emergency vehicles en route', ago: '2m ago' },
  { level: 'critical', location: 'Downtown Core', message: 'Severe congestion - Vehicle breakdown on Main Street', ago: '5m ago' },
  { level: 'warning', location: 'Shopping District', message: 'Heavy traffic expected in 30 minutes', ago: '15m ago' },
  { level: 'info', location: 'Highway Junction', message: 'Traffic signal timing optimized', ago: '25m ago' },
  { level: 'warning', location: 'All Zones', message: 'Weather alert: Rain expected, reduce speed', ago: '35m ago' },
]

const recommendations: Recommendation[] = [
  { from: 'Downtown Core', to: 'Airport Road', currentRoute: 'Via Highway Junction', suggestedRoute: 'Via Industrial Zone', savedMinutes: 12 },
  { from: 'Residential North', to: 'Shopping District', currentRoute: 'Via Downtown Core', suggestedRoute: 'Via Tech Park', savedMinutes: 8 },
  { from: 'University Area', to: 'Industrial Zone', currentRoute: 'Via Shopping District', suggestedRoute: 'Via Highway Junction', savedMinutes: 15 },
]

// Static chart data
const hourlyTrafficData = [
  { time: '6am', vehicles: 3200, speed: 42 },
  { time: '7am', vehicles: 6800, speed: 28 },
  { time: '8am', vehicles: 11200, speed: 15 },
  { time: '9am', vehicles: 9400, speed: 20 },
  { time: '10am', vehicles: 7100, speed: 30 },
  { time: '11am', vehicles: 6500, speed: 34 },
  { time: '12pm', vehicles: 8200, speed: 25 },
  { time: '1pm', vehicles: 7800, speed: 27 },
  { time: '2pm', vehicles: 6900, speed: 31 },
  { time: '3pm', vehicles: 7400, speed: 29 },
  { time: '4pm', vehicles: 9800, speed: 18 },
  { time: '5pm', vehicles: 13500, speed: 12 },
  { time: '6pm', vehicles: 11000, speed: 16 },
  { time: '7pm', vehicles: 7200, speed: 28 },
  { time: '8pm', vehicles: 4800, speed: 38 },
]

const mlModelData = [
  { model: 'Decision Tree', accuracy: 81.4, precision: 79.2, recall: 80.1, f1: 79.6 },
  { model: 'Logistic Reg.', accuracy: 74.8, precision: 72.5, recall: 73.9, f1: 73.2 },
  { model: 'Random Forest', accuracy: 94.2, precision: 93.8, recall: 94.0, f1: 93.9 },
]

const weeklyData = [
  { day: 'Mon', congestion: 62, incidents: 3 },
  { day: 'Tue', congestion: 55, incidents: 2 },
  { day: 'Wed', congestion: 70, incidents: 5 },
  { day: 'Thu', congestion: 48, incidents: 1 },
  { day: 'Fri', congestion: 85, incidents: 7 },
  { day: 'Sat', congestion: 40, incidents: 2 },
  { day: 'Sun', congestion: 30, incidents: 1 },
]

const radarData = [
  { zone: 'Downtown', congestion: 90 },
  { zone: 'Tech Park', congestion: 55 },
  { zone: 'Industrial', congestion: 20 },
  { zone: 'Shopping', congestion: 95 },
  { zone: 'Residential', congestion: 35 },
  { zone: 'University', congestion: 60 },
  { zone: 'Airport Rd', congestion: 50 },
  { zone: 'Highway', congestion: 75 },
]

const fmt = (n: number) => n.toLocaleString('en-IN')

function calcLevel(speed: number): CongestionLevel {
  if (speed < 20) return 'high'
  if (speed < 35) return 'medium'
  return 'low'
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null)
  const [zones, setZones] = useState<Zone[]>(initialZones)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  useEffect(() => {
    if (!currentUser) return undefined
    const timer = window.setInterval(() => {
      setZones(prev => prev.map(zone => {
        const vehicles = Math.max(300, zone.vehicles + Math.round((Math.random() - 0.5) * 160))
        const speedKmph = Math.max(8, Math.min(60, zone.speedKmph + Math.round((Math.random() - 0.5) * 4)))
        return { ...zone, vehicles, speedKmph, level: calcLevel(speedKmph) }
      }))
      setLastUpdated(new Date())
    }, 30000)
    return () => window.clearInterval(timer)
  }, [currentUser])

  const totalVehicles = useMemo(() => zones.reduce((s, z) => s + z.vehicles, 0), [zones])
  const avgSpeed = useMemo(() => Math.round(zones.reduce((s, z) => s + z.speedKmph, 0) / zones.length), [zones])
  const highCount = useMemo(() => zones.filter(z => z.level === 'high').length, [zones])
  const congestionIndex = Math.round((highCount / zones.length) * 100)
  const criticalAlerts = initialAlerts.filter(a => a.level === 'critical').length

  if (!currentUser) {
    return <Login onLogin={(user) => setCurrentUser(user)} />
  }

  return (
    <main className="dashboard">
      <header className="topbar">
        <div>
          <h1>🚦 TrafficFlow AI</h1>
          <p>Predictive Analytics Traffic Congestion Management System</p>
        </div>
        <div className="topbar-right">
          <div className="weather">
            <span className="live">● Live</span>
            <span>🌡 24°C</span>
            <span>💧 65%</span>
            <span>🌤 Clear</span>
          </div>
          <div className="topbar-meta">
            <div className="user-badge" style={{ borderColor: currentUser.color }}>
              <span>{currentUser.avatar}</span>
              <div>
                <span className="user-name">{currentUser.username}</span>
                <span className="user-role">{currentUser.role}</span>
              </div>
            </div>
            <span className="updated-time">Updated: {lastUpdated.toLocaleTimeString('en-IN')}</span>
            <button className="signout-btn" onClick={() => setCurrentUser(null)}>Sign Out</button>
          </div>
        </div>
      </header>

      {/* Metric Cards */}
      <section className="cards">
        <article className="card">
          <p className="delta positive">+12.5%</p>
          <h3>{fmt(totalVehicles)}</h3>
          <p className="metric-label">Total Vehicles</p>
          <p className="metric-sub">Currently on road</p>
        </article>
        <article className="card">
          <p className="delta negative">-8.2%</p>
          <h3>{avgSpeed} km/h</h3>
          <p className="metric-label">Avg. City Speed</p>
          <p className="metric-sub">Optimal: 45 km/h</p>
        </article>
        <article className="card">
          <p className="delta negative">{highCount} zones critical</p>
          <h3>{congestionIndex}%</h3>
          <p className="metric-label">Congestion Index</p>
          <p className="metric-sub">City-wide average</p>
        </article>
        <article className="card card-accent">
          <p className="delta positive">Random Forest</p>
          <h3>94.2%</h3>
          <p className="metric-label">Prediction Accuracy</p>
          <p className="metric-sub">ML model performance</p>
        </article>
        <article className="card">
          <p className="delta critical">{criticalAlerts} critical</p>
          <h3>{initialAlerts.length}</h3>
          <p className="metric-label">Active Alerts</p>
          <p className="metric-sub">Requiring attention</p>
        </article>
        <article className="card">
          <p className="delta positive">+15.8%</p>
          <h3>2.8 tons</h3>
          <p className="metric-label">CO₂ Reduced</p>
          <p className="metric-sub">This month</p>
        </article>
      </section>

      {/* Chart Row 1 */}
      <section className="chart-grid">
        <div className="panel chart-panel">
          <h2>📈 Hourly Vehicle Count & Speed</h2>
          <p className="panel-subtitle">Today's traffic flow across the city</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={hourlyTrafficData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gVehicles" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gSpeed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="time" tick={{ fontSize: 11 }} />
              <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Area yAxisId="left" type="monotone" dataKey="vehicles" stroke="#3b82f6" fill="url(#gVehicles)" name="Vehicles" strokeWidth={2} />
              <Area yAxisId="right" type="monotone" dataKey="speed" stroke="#10b981" fill="url(#gSpeed)" name="Speed (km/h)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="panel chart-panel">
          <h2>📊 Weekly Congestion & Incidents</h2>
          <p className="panel-subtitle">Congestion % and incident count per day</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="congestion" name="Congestion %" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              <Bar dataKey="incidents" name="Incidents" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Chart Row 2 */}
      <section className="chart-grid">
        <div className="panel chart-panel">
          <h2>🤖 ML Model Comparison</h2>
          <p className="panel-subtitle">Accuracy, Precision, Recall, F1-Score</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={mlModelData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="model" tick={{ fontSize: 11 }} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="accuracy" name="Accuracy" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="precision" name="Precision" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="recall" name="Recall" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="f1" name="F1-Score" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="panel chart-panel">
          <h2>🕸 Zone Congestion Radar</h2>
          <p className="panel-subtitle">Congestion intensity across all zones</p>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="zone" tick={{ fontSize: 10 }} />
              <Radar name="Congestion %" dataKey="congestion" stroke="#ef4444" fill="#ef4444" fillOpacity={0.25} strokeWidth={2} />
              <Tooltip />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Speed trend line */}
      <div className="panel chart-panel">
        <h2>🚗 Speed Trend — All Zones</h2>
        <p className="panel-subtitle">Average speed per zone compared to optimal (45 km/h)</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart
            data={zones.map(z => ({ name: z.name.split(' ')[0], speed: z.speedKmph, optimal: 45 }))}
            margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 60]} tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="speed" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4 }} name="Current Speed" />
            <Line type="monotone" dataKey="optimal" stroke="#10b981" strokeWidth={1.5} strokeDasharray="5 5" dot={false} name="Optimal (45 km/h)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Zones / Alerts / Predictions */}
      <section className="grid">
        <div className="panel">
          <h2>🗺 Traffic Zones</h2>
          <p className="panel-subtitle">Live vehicle count and speed per zone</p>
          <div className="legend">
            <span className="badge low">Low</span>
            <span className="badge medium">Medium</span>
            <span className="badge high">High</span>
          </div>
          <ul className="zones">
            {zones.map(zone => (
              <li key={zone.name}>
                <div>
                  <strong>{zone.name}</strong>
                  <p>{fmt(zone.vehicles)} vehicles · {zone.speedKmph} km/h</p>
                </div>
                <span className={`badge ${zone.level}`}>{zone.level}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <h2>🚨 Traffic Alerts</h2>
          <p className="panel-subtitle">{criticalAlerts} critical alerts active</p>
          <ul className="alerts">
            {initialAlerts.map(alert => (
              <li key={`${alert.location}-${alert.message}`} className={`alert-item ${alert.level}`}>
                <div>
                  <span className={`alert-badge ${alert.level}`}>{alert.level.toUpperCase()}</span>
                  <strong> {alert.location}</strong>
                  <p>{alert.message}</p>
                </div>
                <small>{alert.ago}</small>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <h2>🔮 ML Predictions</h2>
          <p className="panel-subtitle">Zone Predictions — Next 30 min · Confidence: 92%</p>
          <ul className="predictions">
            {zones.map(zone => (
              <li key={`pred-${zone.name}`}>
                <span>{zone.name}</span>
                <span className={`badge ${zone.level}`}>{zone.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Route Recommendations */}
      <section className="panel">
        <h2>🛣 Smart Route Recommendations</h2>
        <p className="panel-subtitle">ML-generated alternate routes to reduce congestion</p>
        <ul className="rec-list">
          {recommendations.map(item => (
            <li key={`${item.from}-${item.to}`} className="rec-item">
              <div className="rec-header">
                <strong>{item.from} → {item.to}</strong>
                <span className="saved-badge">Save {item.savedMinutes} min</span>
              </div>
              <p>❌ Current: {item.currentRoute}</p>
              <p>✅ Suggested: {item.suggestedRoute}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer>TrafficFlow AI · Predictive Analytics Traffic Congestion Management System · Refreshes every 30s</footer>
    </main>
  )
}

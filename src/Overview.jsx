import { useState } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { CATEGORIES, today, total } from './data.js'

export default function Overview({ entries, money }) {
  const [month, setMonth] = useState(() => today().slice(0, 7))
  const inMonth = entries.filter((e) => e.date.startsWith(month))
  const spending = inMonth.filter((e) => e.category !== 'Savings')
  const spent = total(spending)
  const slices = CATEGORIES.filter((c) => c.name !== 'Savings')
    .map((c) => ({ ...c, value: total(spending.filter((e) => e.category === c.name)) }))
    .filter((c) => c.value > 0)

  return (
    <>
      <label>
        Month
        <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
      </label>
      <div className="stats">
        <div className="card">
          <small>Spent this month</small>
          <b>{money(spent)}</b>
        </div>
        <div className="card savings">
          <small>Set aside this month</small>
          <b>{money(total(inMonth.filter((e) => e.category === 'Savings')))}</b>
          <small>All time: {money(total(entries.filter((e) => e.category === 'Savings')))}</small>
        </div>
      </div>
      <section className="card">
        {slices.length === 0 ? (
          <p className="muted">No spending logged for this month.</p>
        ) : (
          <>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={slices} dataKey="value" nameKey="name" innerRadius={60}
                  outerRadius={110} stroke="var(--card)" strokeWidth={2} isAnimationActive={false}>
                  {slices.map((s) => <Cell key={s.name} fill={s.color} />)}
                </Pie>
                <Tooltip formatter={(v) => money(v)} />
              </PieChart>
            </ResponsiveContainer>
            <ul>
              {slices.map((s) => (
                <li key={s.name}>
                  <span className="dot" style={{ background: s.color }} />
                  <span className="grow">{s.name}</span>
                  <small>{Math.round((s.value / spent) * 100)}%</small>
                  <span>{money(s.value)}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </>
  )
}

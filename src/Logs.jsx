import { useState } from 'react'
import { CATEGORIES, colorOf } from './data.js'

export default function Logs({ entries, onRemove, money }) {
  const [filter, setFilter] = useState('All')
  const shown = entries
    .filter((e) => filter === 'All' || e.category === filter)
    .sort((a, b) => b.date.localeCompare(a.date))

  return (
    <section className="card">
      <label>
        Show
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          {CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}
        </select>
      </label>
      {shown.length === 0 && <p className="muted">No entries yet.</p>}
      <ul>
        {shown.map((e) => (
          <li key={e.id}>
            <span className="dot" style={{ background: colorOf(e.category) }} />
            <div className="grow">
              <strong>{e.category}</strong>
              <small>{e.date}{e.note && ` · ${e.note}`}</small>
            </div>
            <span>{money(e.amount)}</span>
            <button className="ghost" aria-label={`Delete ${e.category} ${money(e.amount)}`}
              onClick={() => window.confirm('Delete this entry?') && onRemove(e.id)}>✕</button>
          </li>
        ))}
      </ul>
    </section>
  )
}

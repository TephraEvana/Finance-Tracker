import { useState } from 'react'
import { CATEGORIES, today } from './data.js'

export default function Add({ onAdd, currency, money }) {
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [date, setDate] = useState(today)
  const [note, setNote] = useState('')
  const [message, setMessage] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const value = Math.round(Number(amount) * 100) / 100
    if (!(value > 0)) return setMessage('Enter an amount of at least 0.01.')
    onAdd({ amount: value, category, date, note: note.trim() })
    setMessage(`Saved ${money(value)} to ${category}.`)
    setAmount('')
    setNote('')
  }

  return (
    <form className="card" onSubmit={submit}>
      <label>
        Amount ({currency})
        <input className="amount" type="number" inputMode="decimal" min="0.01" step="0.01"
          placeholder="0.00" required value={amount} onChange={(e) => setAmount(e.target.value)} />
      </label>
      <fieldset>
        <legend>Category</legend>
        {CATEGORIES.map((c) => (
          <button type="button" key={c.name} className="chip" style={{ '--c': c.color }}
            aria-pressed={category === c.name} onClick={() => setCategory(c.name)}>
            {c.name}
          </button>
        ))}
      </fieldset>
      <label>
        Date
        <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
      <label>
        Note (optional)
        <input type="text" maxLength="80" value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <button className="primary">{category === 'Savings' ? 'Set aside' : 'Save expense'}</button>
      <p role="status">{message}</p>
    </form>
  )
}

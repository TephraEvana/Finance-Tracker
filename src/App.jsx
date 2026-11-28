import { useEffect } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import { CURRENCIES, formatter, useStored } from './data.js'
import Add from './Add.jsx'
import Logs from './Logs.jsx'
import Overview from './Overview.jsx'

export default function App() {
  const [entries, setEntries] = useStored('entries', [])
  const [currency, setCurrency] = useStored('currency', 'AED')
  const money = formatter(currency)
  const [theme, setTheme] = useStored(
    'theme',
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const add = (entry) => setEntries((list) => [{ ...entry, id: crypto.randomUUID() }, ...list])
  const remove = (id) => setEntries((list) => list.filter((e) => e.id !== id))

  return (
    <div className="app">
      <header>
        <h1>Money Tracker</h1>
        <select className="currency" aria-label="Currency" value={currency}
          onChange={(e) => setCurrency(e.target.value)}>
          {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button className="ghost" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </header>
      <nav>
        <NavLink to="/" end>Add</NavLink>
        <NavLink to="/logs">Logs</NavLink>
        <NavLink to="/overview">Overview</NavLink>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Add onAdd={add} currency={currency} money={money} />} />
          <Route path="/logs" element={<Logs entries={entries} onRemove={remove} money={money} />} />
          <Route path="/overview" element={<Overview entries={entries} money={money} />} />
        </Routes>
      </main>
    </div>
  )
}

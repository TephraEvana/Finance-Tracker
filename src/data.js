import { useEffect, useState } from 'react'

export const CATEGORIES = [
  { name: 'Food', color: '#F59E5B' },
  { name: 'Bills', color: '#EF6F6C' },
  { name: 'Utilities', color: '#5AA9E6' },
  { name: 'Housing', color: '#9B8CE8' },
  { name: 'Fun', color: '#E879B9' },
  { name: 'Savings', color: '#5CC98B' },
]

export const colorOf = (name) => CATEGORIES.find((c) => c.name === name)?.color

export const CURRENCIES = ['AED', 'USD', 'PHP', 'EUR', 'GBP', 'SAR', 'INR']

// Formats only: amounts are never converted between currencies.
export const formatter = (currency) => (n) =>
  new Intl.NumberFormat('en-AE', { style: 'currency', currency }).format(n)

// Local date, not UTC, so late-night entries land on the right day.
export const today = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

// Sum in fils (integers) to avoid floating point drift.
export const total = (list) =>
  list.reduce((sum, e) => sum + Math.round(e.amount * 100), 0) / 100

export function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage blocked or full: the app still works for this visit.
    }
  }, [key, value])
  return [value, setValue]
}

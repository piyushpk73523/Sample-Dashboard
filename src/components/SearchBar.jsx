import React, { useState } from 'react'

export default function SearchBar({ categories, removeWidget }) {
  const [q, setQ] = useState('')

  const results = []
  if (q.trim()) {
    categories.forEach(c =>
      c.widgets.forEach(w => {
        if ((w.name + ' ' + w.text).toLowerCase().includes(q.toLowerCase()))
          results.push({ ...w, category: c.name, categoryId: c.id })
      })
    )
  }

  return (
    <div className="card">
      <input placeholder="Search widgets..." value={q} onChange={e => setQ(e.target.value)} />
      {results.map(r => (
        <div key={r.id}>
          <b>{r.name}</b> in {r.category}
          <button onClick={() => removeWidget(r.categoryId, r.id)}>Remove</button>
        </div>
      ))}
    </div>
  )
}

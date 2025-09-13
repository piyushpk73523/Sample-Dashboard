import React, { useState } from 'react'
import { initialData } from './data/initialData.js'
import Dashboard from './components/Dashboard.jsx'
import SearchBar from './components/SearchBar.jsx'

export default function App() {
  const [categories, setCategories] = useState(initialData.categories)

  const addWidget = (categoryId, widget) => {
    setCategories(cats =>
      cats.map(c => c.id === categoryId ? { ...c, widgets: [...c.widgets, widget] } : c)
    )
  }

  const removeWidget = (categoryId, widgetId) => {
    setCategories(cats =>
      cats.map(c => c.id === categoryId ? { ...c, widgets: c.widgets.filter(w => w.id !== widgetId) } : c)
    )
  }

  return (
    <div className="container">
      <h2>📊 Simple Dashboard</h2>
      <SearchBar categories={categories} removeWidget={removeWidget} />
      <Dashboard categories={categories} addWidget={addWidget} removeWidget={removeWidget} />
    </div>
  )
}

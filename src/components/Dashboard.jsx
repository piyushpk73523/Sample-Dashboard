import React from 'react'
import Category from './Category.jsx'

export default function Dashboard({ categories, addWidget, removeWidget }) {
  return (
    <div>
      {categories.map(cat => (
        <Category key={cat.id} category={cat} addWidget={addWidget} removeWidget={removeWidget} />
      ))}
    </div>
  )
}

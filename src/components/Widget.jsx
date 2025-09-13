import React from 'react'

export default function Widget({ widget, categoryId, removeWidget }) {
  return (
    <div className="card widget">
      <button onClick={() => removeWidget(categoryId, widget.id)}>✕</button>
      <b>{widget.name}</b>
      <p>{widget.text}</p>
    </div>
  )
}

import React from 'react'

export default function ManageWidgetsPanel({ category, removeWidget, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h4>Manage Widgets</h4>
        {category.widgets.map(w => (
          <label key={w.id}>
            <input type="checkbox" defaultChecked onChange={e => !e.target.checked && removeWidget(category.id, w.id)} />
            {w.name}
          </label>
        ))}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  )
}

import React, { useState } from 'react'

export default function AddWidgetForm({ categoryId, addWidget, onClose }) {
  const [name, setName] = useState('')
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    const widget = { id: Date.now().toString(), name, text }
    addWidget(categoryId, widget)
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h4>Add Widget</h4>
        <form onSubmit={handleSubmit}>
          <input placeholder="Widget Name" value={name} onChange={e => setName(e.target.value)} />
          <textarea placeholder="Widget Text" value={text} onChange={e => setText(e.target.value)} />
          <button type="submit">Add</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </form>
      </div>
    </div>
  )
}

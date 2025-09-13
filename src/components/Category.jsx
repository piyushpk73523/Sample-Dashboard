import React, { useState } from 'react'
import Widget from './Widget.jsx'
import AddWidgetForm from './AddWidgetForm.jsx'
import ManageWidgetsPanel from './ManageWidgetsPanel.jsx'

export default function Category({ category, addWidget, removeWidget }) {
  const [showAdd, setShowAdd] = useState(false)
  const [showManage, setShowManage] = useState(false)

  return (
    <div className="card">
      <h3>{category.name}</h3>
      <button onClick={() => setShowAdd(true)}>+ Add Widget</button>
      <button onClick={() => setShowManage(true)}>Manage</button>
      <div className="row">
        {category.widgets.map(w => (
          <Widget key={w.id} widget={w} categoryId={category.id} removeWidget={removeWidget} />
        ))}
      </div>
      {showAdd && <AddWidgetForm categoryId={category.id} addWidget={addWidget} onClose={() => setShowAdd(false)} />}
      {showManage && <ManageWidgetsPanel category={category} removeWidget={removeWidget} onClose={() => setShowManage(false)} />}
    </div>
  )
}

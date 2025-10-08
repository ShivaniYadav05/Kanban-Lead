import React, { useState } from 'react';

export default function LeadFormModal({ onClose, onSave, agents }) {
  const [form, setForm] = useState({ name: '', contact: '', phone: '', priority: 'Medium', notes: '', agent: agents[0] });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name) return alert('Name required');
    onSave(form);
  };

  return (
    <div className="modal">
      <form className="modal-content" onSubmit={submit}>
        <h3>New Lead</h3>
        <input placeholder="Lead name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
        <input placeholder="Contact (email)" value={form.contact} onChange={e => setForm(f => ({ ...f, contact: e.target.value }))} />
        <input placeholder="Phone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
        <select value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <select value={form.agent} onChange={e => setForm(f => ({ ...f, agent: e.target.value }))}>
          {agents.map(a => <option key={a}>{a}</option>)}
        </select>
        <textarea placeholder="Notes" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />

        <div className="modal-actions">
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit">Save</button>
        </div>
      </form>
    </div>
  );
}

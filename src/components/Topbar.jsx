import React from 'react';

export default function Topbar({ onSearch }) {
  return (
    <header className="topbar">
      <h1>Lead Kanban</h1>
      <input
        placeholder="Search leads by name or agent..."
        onChange={e => onSearch(e.target.value)}
      />
    </header>
  );
}

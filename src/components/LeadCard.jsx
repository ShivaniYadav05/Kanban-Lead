import React from 'react';

export default function LeadCard({ lead }) {
  if (!lead) return null;
  return (
    <div className={`card priority-${lead.priority?.toLowerCase()}`}>
      <div className="card-top">
        <strong>{lead.name}</strong>
        <span className="tag">{lead.priority}</span>
      </div>
      <div className="card-body">
        <div>{lead.contact}</div>
        <div>{lead.phone}</div>
        <div className="agent">{lead.agent}</div>
        <p className="notes">{lead.notes}</p>
      </div>
    </div>
  );
}

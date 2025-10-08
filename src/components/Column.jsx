import React, { useContext, useState } from 'react';
import { Draggable } from 'react-beautiful-dnd';
import LeadCard from './LeadCard';
import LeadFormModal from './LeadFormModal';
import { AgentsContext } from '../context/AgentsContext';

export default function Column({ column, leads, setLeads, addLead, search }) {
  const { agents } = useContext(AgentsContext);
  const [open, setOpen] = useState(false);

  const filteredLeadIds = column.leadIds.filter(id => {
    const l = leads[id];
    if (!l) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return l.name.toLowerCase().includes(q) || (l.agent || '').toLowerCase().includes(q);
  });

  return (
    <div className="column">
      <div className="column-header">
        <h3>{column.title}</h3>
        <button onClick={() => setOpen(true)}>+ Add</button>
      </div>

      <div className="cards">
        {filteredLeadIds.map((leadId, index) => (
          <Draggable draggableId={leadId} index={index} key={leadId}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.draggableProps}
                {...provided.dragHandleProps}
              >
                <LeadCard lead={leads[leadId]} />
              </div>
            )}
          </Draggable>
        ))}
      </div>

      {open && (
        <LeadFormModal
          onClose={() => setOpen(false)}
          onSave={(data) => {
            addLead(data, column.id);
            setOpen(false);
          }}
          agents={agents}
        />
      )}
    </div>
  );
}

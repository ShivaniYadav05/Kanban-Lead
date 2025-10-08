import React, { useEffect, useState } from 'react';
import AgentsProvider from './context/AgentsContext';
import Board from './components/Board';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import { loadState, saveState } from './utils/storage';
import { defaultColumns, sampleLeads } from './data/sampleData';

export default function App() {
  const persisted = loadState();
  const [columns, setColumns] = useState(persisted?.columns || defaultColumns);
  const [leads, setLeads] = useState(persisted?.leads || {});
  const [agents] = useState(persisted?.agents || ['John', 'Priya', 'Ahmed']);
  const [search, setSearch] = useState('');

  useEffect(() => {
    saveState({ columns, leads, agents });
  }, [columns, leads, agents]);

  const addLead = (lead, columnId) => {
    const id = lead.id || Date.now().toString();
    const newLead = { ...lead, id };
    setLeads(prev => ({ ...prev, [id]: newLead }));
    setColumns(prev => ({
      ...prev,
      [columnId]: { ...prev[columnId], leadIds: [id, ...prev[columnId].leadIds] }
    }));
  };

  return (
    <AgentsProvider>
      <div className="app">
        <Topbar onSearch={setSearch} />
        <main>
          <Dashboard columns={columns} leads={leads} agents={agents} />
          <Board
            columns={columns}
            setColumns={setColumns}
            leads={leads}
            setLeads={setLeads}
            addLead={addLead}
            search={search}
          />
        </main>
      </div>
    </AgentsProvider>
  );
}

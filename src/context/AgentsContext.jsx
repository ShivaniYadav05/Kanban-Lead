import React, { createContext, useState } from 'react';
import { defaultAgents } from '../data/sampleData';

export const AgentsContext = createContext();

export default function AgentsProvider({ children }) {
  const [agents] = useState(defaultAgents);
  return (
    <AgentsContext.Provider value={{ agents }}>
      {children}
    </AgentsContext.Provider>
  );
}

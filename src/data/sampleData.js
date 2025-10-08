import { v4 as uuid } from 'uuid';

export const defaultColumns = {
  'col-1': { id: 'col-1', title: 'New Lead', leadIds: [] },
  'col-2': { id: 'col-2', title: 'Contacted', leadIds: [] },
  'col-3': { id: 'col-3', title: 'Qualified', leadIds: [] },
  'col-4': { id: 'col-4', title: 'Won', leadIds: [] },
  'col-5': { id: 'col-5', title: 'Lost', leadIds: [] }
};

export const sampleLeads = {
  [uuid()]: {
    id: uuid(),
    name: 'Acme Corp',
    contact: 'sales@acme.com',
    phone: '',
    priority: 'High',
    notes: 'Interested in enterprise plan',
    agent: 'Priya'
  }
};

export const defaultAgents = ['John', 'Priya', 'Ahmed'];

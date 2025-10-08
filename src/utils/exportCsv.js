import Papa from 'papaparse';

export function exportLeadsToCsv(leads) {
  const rows = Object.values(leads).map(l => ({
    id: l.id,
    name: l.name,
    contact: l.contact,
    phone: l.phone,
    priority: l.priority,
    agent: l.agent,
    notes: l.notes
  }));
  const csv = Papa.unparse(rows);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'leads.csv';
  link.click();
}

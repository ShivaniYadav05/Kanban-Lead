import React from 'react';

export default function Dashboard({ columns, leads, agents }) {
  const leadsPerStage = Object.values(columns).map(c => ({
    title: c.title,
    count: c.leadIds.length
  }));

  const perAgent = agents.map(a => ({
    agent: a,
    count: Object.values(leads).filter(l => l.agent === a).length
  }));

  return (
    <section className="dashboard">
      <div className="stats">
        {leadsPerStage.map(s => (
          <div key={s.title} className="stat">
            <div className="num">{s.count}</div>
            <div className="label">{s.title}</div>
          </div>
        ))}
      </div>
      <div className="stats">
        {perAgent.map(a => (
          <div key={a.agent} className="stat">
            <div className="num">{a.count}</div>
            <div className="label">{a.agent}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

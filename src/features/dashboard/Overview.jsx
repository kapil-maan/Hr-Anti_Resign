import React from 'react';
import { Activity, ArrowRight, CheckCircle2, ClipboardList, HeartHandshake, BriefcaseBusiness, Sparkles } from 'lucide-react';
import { Pill } from '../../components/Pill.jsx';
import { Heading } from '../../components/Heading.jsx';
import { Chart } from '../../components/PulseChart.jsx';
import { GrievanceTable } from '../grievances/GrievanceTable.jsx';
export function Overview({
  d,
  go
}) {
  const open = d.grievances.filter(g => g.status !== 'Resolved').length,
    alerts = d.insights.filter(i => i.concerns?.length).length,
    active = d.actions.filter(a => a.status !== 'Completed').length;
  const metrics = [['Satisfaction', d.satisfaction === null ? '—' : d.satisfaction + '/5', HeartHandshake, 'Aggregate survey rating'], ['Open grievances', open, ClipboardList, 'Awaiting resolution'], ['Teams needing care', alerts, Activity, 'Team-level concerns'], ['Internal opportunities', d.opportunities.length, BriefcaseBusiness, 'Available projects'], ['Pending actions', active, CheckCircle2, 'Follow-up tasks']];
  return <>
    <Heading title="People overview" subtitle="Understand concerns early and support people before they disengage." />
    <div className="welcome">
      <div>
        <div className="welcomeLabel"><Sparkles size={17} /> RETENTION INTELLIGENCE</div>
        <h2>Listen early. Act thoughtfully.</h2>
        <p>Turn employee feedback into practical support and stronger teams.</p>
        <button onClick={() => go('Retention insights')}>Explore retention insights <ArrowRight size={16} /></button>
      </div>
      <div className="welcomeArt">
        <HeartHandshake size={112} strokeWidth={1} />
      </div>
    </div>
    <div className="metrics">
      {metrics.map(([label, value, Icon, description]) => <div className="card metric" key={label}>
        <div className="metricIcon">
          <Icon size={20} />
        </div>
        <span>
          {label}
        </span>
        <strong>
          {value}
        </strong>
        <small>
          {description}
        </small>
      </div>)}
    </div>
    <div className="grid two">
      <div className="card">
        <div className="cardhead">
          <h2>Employee pulse by team</h2>
          <Pill tone="green">5+ responses</Pill>
        </div>
        <Chart d={d} />
      </div>
      <div className="card">
        <div className="cardhead">
          <h2>Retention concerns</h2>
          <button className="textbtn" onClick={() => go('Retention insights')}>View insights <ArrowRight size={15} /></button>
        </div>
        {d.insights.filter(i => i.concerns?.length).map(i => <div className="alert" key={i.team}>
          <Activity size={20} />
          <div>
            <strong>
              {i.team}
            </strong>
            <p>
              {i.concerns.join(' · ')}
            </p>
            <small>{i.count} responses · {i.action}</small>
          </div>
        </div>)}
        {!alerts && <p>No elevated team-level concerns.</p>}
        <h3>Follow-up actions</h3>
        {d.actions.slice(0, 3).map(a => <div className="lineitem" key={a.id}>
          <div>
            <strong>
              {a.title}
            </strong>
            <small>
              {a.team}
            </small>
          </div>
          <Pill tone={a.status === 'Completed' ? 'green' : 'amber'}>
            {a.status}
          </Pill>
        </div>)}
      </div>
    </div>
    <div className="card">
      <div className="cardhead">
        <h2>Recent grievances</h2>
        <button className="textbtn" onClick={() => go('Grievances')}>Manage cases <ArrowRight size={15} /></button>
      </div>
      <GrievanceTable rows={d.grievances.slice(-4).reverse()} />
    </div>
  </>;
}

import React from 'react';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import { employeeNav } from '../../config/navigation.js';
import { Heading } from '../../components/Heading.jsx';
export function EmployeeHome({
  go
}) {
  return <>
    <Heading title="Your employee portal" subtitle="Get answers, share concerns, and explore what comes next." />
    <div className="welcome">
      <div>
        <h2>Your voice matters.</h2>
        <p>We want to make work better, together.</p>
        <button onClick={() => go('Pulse check')}>Share a quick check-in <ArrowRight size={17} /></button>
      </div>
      <HeartHandshake className="welcomeArt" size={130} />
    </div>
    <div className="grid two">
      {employeeNav.slice(1).map(([label, Icon]) => <button className="card tile" key={label} onClick={() => go(label)}>
        <span className="metricIcon">
          <Icon size={24} />
        </span>
        <h2>
          {label}
        </h2>
        <ArrowRight size={20} />
      </button>)}
    </div>
  </>;
}

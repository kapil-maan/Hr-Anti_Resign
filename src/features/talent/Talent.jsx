import React from 'react';
import { BriefcaseBusiness } from 'lucide-react';
import { Pill } from '../../components/Pill.jsx';
import { Heading } from '../../components/Heading.jsx';
export function Talent({
  d,
  employee = false
}) {
  return <>
    <Heading title={employee ? 'Internal opportunities' : 'Talent discovery'} subtitle={employee ? 'Explore projects that support your career growth.' : 'Find colleagues with relevant skills; all decisions stay with people.'} />
    <div className="grid three">
      {d.matches.map(o => <div className="card opportunity" key={o.id}>
        <span className="metricIcon">
          <BriefcaseBusiness size={22} />
        </span>
        <h2>
          {o.title}
        </h2>
        <Pill>
          {o.team}
        </Pill>
        <p>
          {o.description}
        </p>
        <div className="tags">
          {o.skills.split(',').map(x => <Pill key={x}>
            {x.trim()}
          </Pill>)}
        </div>
        {!employee && <>
          <h3>Relevant skill matches</h3>
          {o.candidates.map(c => <div className="lineitem" key={c.id}>
            <div>
              <strong>
                {c.name}
              </strong>
              <small>{c.role} · {c.skills.join(', ')}</small>
            </div>
          </div>)}
          {!o.candidates.length && <p>No matches yet.</p>}
        </>}
      </div>)}
    </div>
  </>;
}

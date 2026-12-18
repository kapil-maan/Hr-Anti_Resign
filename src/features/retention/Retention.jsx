import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { hrApi } from "../../api/hrApi.js";
import { Pill } from '../../components/Pill.jsx';
import { Heading } from '../../components/Heading.jsx';
import { PulseChart } from '../../components/PulseChart.jsx';
export function Retention({
  d,
  action,
  busy
}) {
  const [explanations, set] = useState({});
  return <>
    <Heading title="Retention insights" subtitle="Team-level check-ins inform supportive interventions, not individual resignation predictions." />
    <div className="grid three">
      {d.insights.map(i => <div className="card" key={i.team}>
        <div className="cardhead">
          <h2>
            {i.team}
          </h2>
          <Pill tone={i.hidden ? 'neutral' : i.concerns.length ? 'amber' : 'green'}>
            {i.hidden ? 'Insufficient data' : i.level}
          </Pill>
        </div>
        <p>
          {i.hidden ? 'Waiting for at least five responses.' : i.count + ' anonymous responses'}
        </p>
        {!i.hidden && <>
          <div className="scoregrid">
            {[['Satisfaction', i.satisfaction], ['Workload', i.workload], ['Growth', i.growth]].map(([label, v]) => <div key={label}>
              <small>
                {label}
              </small>
              <strong>{v}/5</strong>
            </div>)}
          </div>
          <h3>
            {i.concerns.join(' · ') || 'No elevated concerns'}
          </h3>
          <p>
            {i.action}
          </p>
          {i.themes?.length > 0 && <div className='tags'>
            {i.themes.map(t => <Pill key={t.theme}>{t.theme}: {t.count} mentions</Pill>)}
          </div>}
          {explanations[i.team] && <div className="insight">
            {explanations[i.team]}
          </div>}
          <button className="secondary" disabled={busy} onClick={async () => {
            const r = await action(() => hrApi.explainTeam(i.team), null, false);
            if (r) set({
              ...explanations,
              [i.team]: r.answer + ' (' + r.source + ')'
            });
          }}><Sparkles size={16} /> Explain insight</button>
          <button disabled={busy} onClick={() => action(() => hrApi.createAction({
            team: i.team,
            title: i.action,
            owner: 'HR team'
          }), 'Action added.')}>Create support action</button>
        </>}
      </div>)}
    </div>
    <div className="grid two">
      <div className="card">
        <h2>Team pulse</h2>
        <PulseChart insights={d.insights} />
      </div>
      <div className="card">
        <h2>Aggregate workforce hours</h2>
        <p>Illustrative weekly averages, not individual behavior scores.</p>
        {d.workforce.map(w => <div key={w.team} className="lineitem">
          <strong>
            {w.team}
          </strong>
          <span>
            {w.avgHours === null ? 'Insufficient group size' : w.avgHours + ' hrs/week'}
          </span>
        </div>)}
      </div>
    </div>
  </>;
}


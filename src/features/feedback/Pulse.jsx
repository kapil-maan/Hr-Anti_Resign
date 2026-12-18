import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { teams } from '../../config/navigation.js';
import { hrApi } from "../../api/hrApi.js";
import { Heading } from '../../components/Heading.jsx';
import { TeamSelect } from '../../components/TeamSelect.jsx';
import { RatingScale } from '../../components/RatingScale.jsx';
export function Pulse({
  action,
  busy
}) {
  const [team, setTeam] = useState(teams[0]),
    [satisfaction, setS] = useState(3),
    [workload, setW] = useState(3),
    [growth, setG] = useState(3),
    [comment, setComment] = useState('');
  const [sent, setSent] = useState(false);
  return <>
    <Heading title="Your workplace check-in" subtitle="Voluntary, anonymous feedback. Team scores only appear after five submissions." />
    <div className="card narrow">
      {sent ? <div className="success">
        <CheckCircle2 size={54} />
        <h2>Thank you for sharing.</h2>
        <p>Your response helps HR understand team needs.</p>
        <button onClick={() => setSent(false)}>New check-in</button>
      </div> : <form className="form" onSubmit={async e => {
        e.preventDefault();
        const r = await action(() => hrApi.submitFeedback({
          team,
          satisfaction,
          workload,
          growth,
          comment
        }), 'Check-in saved.');
        if (r) {
          setSent(true);
          setComment('');
        }
      }}>
        <label>Team<TeamSelect value={team} onChange={setTeam} /></label>
        {[['Workplace satisfaction', satisfaction, setS, 'Very low', 'Very high'], ['Workload', workload, setW, 'Light', 'Very heavy'], ['Career growth', growth, setG, 'Very limited', 'Very strong']].map(([label, value, set, low, high]) => <RatingScale key={label} label={label} value={value} onChange={set} low={low} high={high} />)}
        <label>Optional feedback<textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="What could make work better? Avoid personal details." maxLength={600} /></label>
        <button disabled={busy}>Submit anonymous check-in</button>
      </form>}
    </div>
  </>;
}


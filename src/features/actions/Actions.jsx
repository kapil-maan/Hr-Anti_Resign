import React, { useState } from 'react';
import { teams } from '../../config/navigation.js';
import { hrApi } from "../../api/hrApi.js";
import { Heading } from '../../components/Heading.jsx';
import { TeamSelect } from '../../components/TeamSelect.jsx';
export function Actions({
  d,
  action,
  busy
}) {
  const [title, setTitle] = useState(''),
    [team, setTeam] = useState(teams[0]),
    [owner, setOwner] = useState('HR team');
  return <>
    <Heading title="Action center" subtitle="Assign and monitor practical retention initiatives." />
    <div className="card">
      <h2>New support action</h2>
      <form className="formrow" onSubmit={async e => {
        e.preventDefault();
        const r = await action(() => hrApi.createAction({
          title,
          team,
          owner
        }), 'Action created.');
        if (r) setTitle('');
      }}>
        <input value={title} onChange={e => setTitle(e.target.value)} required placeholder="What action will help?" />
        <TeamSelect value={team} onChange={setTeam} />
        <input value={owner} onChange={e => setOwner(e.target.value)} placeholder="Owner" />
        <button disabled={busy}>Add action</button>
      </form>
    </div>
    <div className="card">
      {d.actions.map(a => <div className="lineitem" key={a.id}>
        <div>
          <strong>
            {a.title}
          </strong>
          <small>{a.team} · {a.owner}</small>
        </div>
        <select aria-label={a.title} value={a.status} onChange={e => action(() => hrApi.updateAction(a.id, {
          status: e.target.value
        }), 'Action updated.')}>
          {['Open', 'In progress', 'Completed'].map(s => <option key={s}>
            {s}
          </option>)}
        </select>
      </div>)}
    </div>
  </>;
}

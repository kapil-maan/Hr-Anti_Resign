import React, { useState } from 'react';
import { teams } from '../../config/navigation.js';
import { hrApi } from "../../api/hrApi.js";
import { Heading } from '../../components/Heading.jsx';
import { TeamSelect } from '../../components/TeamSelect.jsx';
export function Concern({
  action,
  busy
}) {
  const [team, setTeam] = useState(teams[0]),
    [description, setDescription] = useState(''),
    [anonymous, setAnon] = useState(true),
    [contact, setContact] = useState(''),
    [reference, setRef] = useState(''),
    [track, setTrack] = useState(null);
  return <>
    <Heading title="Raise a concern" subtitle="Submit a workplace issue confidentially in this synthetic demo." />
    <div className="grid two">
      <div className="card">
        <h2>New grievance</h2>
        <form className="form" onSubmit={async e => {
          e.preventDefault();
          const r = await action(() => hrApi.submitGrievance({
            team,
            description,
            anonymous,
            contact
          }), 'Concern submitted. Keep your reference ID.');
          if (r) {
            setRef(r.id);
            setDescription('');
            setTrack(r);
          }
        }}>
          <label>Team<TeamSelect value={team} onChange={setTeam} /></label>
          <label className="check"><input type="checkbox" checked={anonymous} onChange={e => setAnon(e.target.checked)} /> Remain anonymous</label>
          {!anonymous && <label>Contact (fictional only)<input required value={contact} onChange={e => setContact(e.target.value)} /></label>}
          <label>Describe your concern<textarea required minLength={10} value={description} onChange={e => setDescription(e.target.value)} placeholder="What would you like HR to know?" /></label>
          <button disabled={busy}>Submit concern</button>
        </form>
      </div>
      <div className="card">
        <h2>Track a concern</h2>
        <p>Use your private reference ID to check its status.</p>
        <form className="formrow" onSubmit={async e => {
          e.preventDefault();
          const r = await action(() => hrApi.trackGrievance(reference), null, false);
          setTrack(r);
        }}>
          <input value={reference} onChange={e => setRef(e.target.value)} placeholder="GR-XXXXXXXX" required />
          <button disabled={busy}>Check</button>
        </form>
        {track && <div className="insight">
          <strong>
            {track.id}
          </strong>
          <p>Status: {track.status}</p>
          {track.category && <p>Category: {track.category}</p>}
        </div>}
      </div>
    </div>
  </>;
}

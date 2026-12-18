import React, { useState } from 'react';
import { hrApi } from "../../api/hrApi.js";
import { Heading } from '../../components/Heading.jsx';
export function Skills({
  d,
  action,
  busy
}) {
  const [chosen, setChosen] = useState(d.employees[0]?.id || ''),
    [skills, setSkills] = useState(d.employees[0]?.skills || ''),
    [interests, setInterests] = useState(d.employees[0]?.interests || '');
  return <>
    <Heading title="My career profile" subtitle="Choose a fictional profile in this demo and update your skills and career interests." />
    <div className="card narrow">
      <form className="form" onSubmit={e => {
        e.preventDefault();
        action(() => hrApi.updateProfile(chosen, {
          skills,
          interests
        }), 'Career profile updated.');
      }}>
        <label>Demo employee<select required value={chosen} onChange={e => {
            const x = d.employees.find(q => q.id === e.target.value);
            setChosen(x.id);
            setSkills(x.skills);
            setInterests(x.interests);
          }}>
            {d.employees.map(x => <option key={x.id} value={x.id}>
              {x.name}
            </option>)}
          </select></label>
        <label>Skills (comma-separated)<input required value={skills} onChange={e => setSkills(e.target.value)} /></label>
        <label>Career interests<textarea required value={interests} onChange={e => setInterests(e.target.value)} /></label>
        <button disabled={busy || !chosen}>Save profile</button>
      </form>
    </div>
  </>;
}

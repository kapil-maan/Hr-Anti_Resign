import React, { useState } from 'react';
import { Pill } from '../../components/Pill.jsx';
import { Heading } from '../../components/Heading.jsx';
export function Directory({
  d
}) {
  const [q, setQ] = useState('');
  return <>
    <Heading title="Employee directory" subtitle="Professional profiles and career interests. Anonymous feedback is kept separate." />
    <div className="card">
      <input className="search" placeholder="Search name, team or skill" value={q} onChange={e => setQ(e.target.value)} />
      <div className="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Team</th>
              <th>Skills</th>
              <th>Experience</th>
              <th>Career interests / review</th>
            </tr>
          </thead>
          <tbody>
            {d.employees.filter(e => Object.values(e).join(' ').toLowerCase().includes(q.toLowerCase())).map(e => <tr key={e.id}>
              <td>
                <strong>
                  {e.name}
                </strong>
                <small>{e.role} · {e.tenure}</small>
              </td>
              <td>
                {e.team}
              </td>
              <td>
                <div className="tags">
                  {e.skills.split(',').map(s => <Pill key={s}>
                    {s.trim()}
                  </Pill>)}
                </div>
              </td>
              <td>
                {e.experience}
              </td>
              <td>
                {e.interests}
                <small>
                  {e.review}
                </small>
              </td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </div>
  </>;
}

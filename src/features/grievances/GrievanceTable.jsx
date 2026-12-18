import React from 'react';
import { Pill } from '../../components/Pill.jsx';
export function GrievanceTable({
  rows,
  edit
}) {
  return <div className="tablewrap">
    <table>
      <thead>
        <tr>
          <th>Case</th>
          <th>Concern</th>
          <th>Team</th>
          <th>Urgency</th>
          <th>Status</th>
          {edit && <th>Update</th>}
        </tr>
      </thead>
      <tbody>
        {rows.map(g => <tr key={g.id}>
          <td>
            <strong>
              {g.id}
            </strong>
            <small>
              {g.identified ? 'Identified' : 'Anonymous'}
            </small>
          </td>
          <td>
            <strong>
              {g.category}
            </strong>
            <small>
              {g.description}
            </small>
          </td>
          <td>
            {g.team}
          </td>
          <td>
            <Pill tone={g.urgency === 'High' ? 'red' : 'neutral'}>
              {g.urgency}
            </Pill>
          </td>
          <td>
            <Pill tone={g.status === 'Resolved' ? 'green' : 'amber'}>
              {g.status}
            </Pill>
            <small>
              {g.owner}
            </small>
          </td>
          {edit && <td>
            <select aria-label={'Update ' + g.id} value={g.status} onChange={e => edit(g, e.target.value)}>
              {['Open', 'In progress', 'Resolved'].map(s => <option key={s}>
                {s}
              </option>)}
            </select>
          </td>}
        </tr>)}
      </tbody>
    </table>
    {!rows.length && <p>No grievances yet.</p>}
  </div>;
}

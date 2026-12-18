import React from 'react';
import { request } from '../../api/client.js';
import { Heading } from '../../components/Heading.jsx';
import { GrievanceTable } from './GrievanceTable.jsx';
export function Grievances({
  d,
  action
}) {
  return <><Heading title="Grievances" subtitle="Review categorized concerns, assign ownership and follow them through resolution." /><div className="card"><GrievanceTable rows={d.grievances} edit={(g, status) => action(() => request('/grievances/' + g.id, 'PATCH', {
        status,
        owner: 'HR team'
      }), 'Case updated.')} /></div></>;
}

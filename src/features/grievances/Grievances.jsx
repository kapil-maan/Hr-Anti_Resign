import React from 'react';
import { hrApi } from "../../api/hrApi.js";
import { Heading } from '../../components/Heading.jsx';
import { GrievanceTable } from './GrievanceTable.jsx';
export function Grievances({
  d,
  action
}) {
  return <>
    <Heading title="Grievances" subtitle="Review categorized concerns, assign ownership and follow them through resolution." />
    <div className="card">
      <GrievanceTable rows={d.grievances} edit={(g, status) => action(() => hrApi.updateGrievance(g.id, {
        status,
        owner: 'HR team'
      }), 'Case updated.')} />
    </div>
  </>;
}

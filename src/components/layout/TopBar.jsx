import React from 'react';
import { ChevronRight } from 'lucide-react';
export function TopBar({
  role,
  page,
  data,
  switchRole
}) {
  return <header className="top">
    <div className="breadcrumb">Workspace <ChevronRight size={15} /> <strong>
        {page}
      </strong></div>
    <div className="topright">
      <span className="mode">
        {data?.mode || 'Connecting…'}
      </span>
      <div className="roles">
        <button className={role === 'HR' ? 'selected' : ''} onClick={() => switchRole('HR')}>HR</button>
        <button className={role === 'Employee' ? 'selected' : ''} onClick={() => switchRole('Employee')}>Employee</button>
      </div>
    </div>
  </header>;
}

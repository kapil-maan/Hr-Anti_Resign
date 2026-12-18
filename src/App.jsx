import React, { useState } from 'react';
import { useWorkspace } from './hooks/useWorkspace.js';
import { WorkspaceLayout } from './components/layout/WorkspaceLayout.jsx';
import { Overview } from './features/dashboard/Overview.jsx';
import { Directory } from './features/employees/Directory.jsx';
import { Grievances } from './features/grievances/Grievances.jsx';
import { Retention } from './features/retention/Retention.jsx';
import { Talent } from './features/talent/Talent.jsx';
import { Actions } from './features/actions/Actions.jsx';
import { EmployeeHome } from './features/employee/EmployeeHome.jsx';
import { Ask } from './features/assistant/Ask.jsx';
import { Concern } from './features/grievances/Concern.jsx';
import { Pulse } from './features/feedback/Pulse.jsx';
import { Skills } from './features/employees/Skills.jsx';
const hrPages = {
  'Overview': Overview,
  'Employee directory': Directory,
  'Grievances': Grievances,
  'Retention insights': Retention,
  'Talent discovery': Talent,
  'Action center': Actions
};
const employeePages = {
  'Home': EmployeeHome,
  'Ask HR': Ask,
  'Raise a concern': Concern,
  'Pulse check': Pulse,
  'Opportunities': Talent,
  'My skills': Skills
};
export function App() {
  const [role, setRole] = useState('HR');
  const [page, setPage] = useState('Overview');
  const {
    data,
    error,
    notice,
    busy,
    refresh,
    action,
    clearNotice
  } = useWorkspace();
  function navigate(next) {
    setPage(next);
    clearNotice();
  }
  function switchRole(next) {
    setRole(next);
    navigate(next === 'HR' ? 'Overview' : 'Home');
  }
  const Page = (role === 'HR' ? hrPages : employeePages)[page];
  return <WorkspaceLayout role={role} page={page} data={data} navigate={navigate} switchRole={switchRole}>
    {error ? <div className="card">
      <h2>Connection problem</h2>
      <p>
        {error}
      </p>
      <button onClick={refresh}>Retry</button>
    </div> : !data ? <p>Loading workspace...</p> : <>
      {notice && <div className="notice" role="status">
        {notice}
        <button className="plain" aria-label="Dismiss message" onClick={clearNotice}>×</button>
      </div>}
      {Page && <Page d={data} go={navigate} action={action} busy={busy} employee={role === 'Employee'} />}
    </>}
  </WorkspaceLayout>;
}

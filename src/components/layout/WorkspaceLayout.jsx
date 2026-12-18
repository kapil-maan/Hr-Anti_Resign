import React from 'react';
import { Sidebar } from './Sidebar.jsx';
import { TopBar } from './TopBar.jsx';
export function WorkspaceLayout({
  role,
  page,
  data,
  navigate,
  switchRole,
  children
}) {
  return <div className="app">
    <Sidebar role={role} page={page} navigate={navigate} />
    <main>
      <TopBar role={role} page={page} data={data} switchRole={switchRole} />
      <div className="content">
        {children}
      </div>
    </main>
  </div>;
}

import React from 'react';
import { HeartHandshake, ShieldCheck } from 'lucide-react';
import { hrNav, employeeNav } from '../../config/navigation.js';
export function Sidebar({
  role,
  page,
  navigate
}) {
  return <aside className="sidebar">
    <div className="brand">
      <span className="brandicon">
        <HeartHandshake size={25} />
      </span>
      <div>HR Anti-Resign<small>People intelligence</small></div>
    </div>
    <div className="workspace">
      <span className="workspaceIcon">
        {role === 'HR' ? 'HR' : 'EP'}
      </span>
      <div>
        <strong>
          {role === 'HR' ? 'HR workspace' : 'Employee portal'}
        </strong>
        <small>Demo company</small>
      </div>
    </div>
    <nav>
      {(role === 'HR' ? hrNav : employeeNav).map(([label, Icon]) => <button key={label} onClick={() => navigate(label)} className={page === label ? 'active' : ''}>
        <Icon size={19} />
        {label}
      </button>)}
    </nav>
    <div className="sidebottom">
      <ShieldCheck size={18} />
      <div>
        <strong>Privacy-first demo</strong>
        <small>Synthetic data only</small>
      </div>
    </div>
  </aside>;
}

import React from 'react';
import { teams } from '../config/navigation.js';
export function TeamSelect({
  value,
  onChange
}) {
  return <select value={value} onChange={e => onChange(e.target.value)}>
    {teams.map(team => <option key={team}>
      {team}
    </option>)}
  </select>;
}

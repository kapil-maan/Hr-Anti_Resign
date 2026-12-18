import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
export function PulseChart({ insights }) {
  return <div className="chart">
    <ResponsiveContainer width="100%" height={270}>
      <BarChart data={insights.filter(i => !i.hidden)} margin={{
        top: 10,
        right: 12,
        left: -25,
        bottom: 5
      }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="team" tick={{
          fontSize: 12
        }} />
        <YAxis domain={[0, 5]} tickCount={6} />
        <Tooltip />
        <Legend />
        <Bar dataKey="satisfaction" name="Satisfaction" fill="#3d8a76" radius={[5, 5, 0, 0]} />
        <Bar dataKey="workload" name="Workload" fill="#d8a45d" radius={[5, 5, 0, 0]} />
        <Bar dataKey="growth" name="Career growth" fill="#92a9d5" radius={[5, 5, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>;
}


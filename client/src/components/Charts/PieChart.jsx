import React from 'react';
import { PieChart as RCPieChart, Pie, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function PieChart({ data }) {
  const byBrand = {};
  data.forEach(r => {
    byBrand[r.brand] = (byBrand[r.brand] || 0) + Number(r.revenue || 0);
  });
  const series = Object.keys(byBrand).map(b => ({ name: b, value: byBrand[b] }));

  // Optional colors for variety
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A020F0', '#FF4444'];

  return (
    <div className="chart-card">
      <h4>Brand Share</h4>
      <ResponsiveContainer width="100%" height={250}>
        <RCPieChart>
          <Pie
            data={series}
            cx="50%"
            cy="50%"
            outerRadius={80}
            dataKey="value"
            nameKey="name"
            label
          >
            {series.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </RCPieChart>
      </ResponsiveContainer>
    </div>
  );
}

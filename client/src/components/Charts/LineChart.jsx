import React from 'react';
import { LineChart as RCLineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';


export default function LineChart({ data }){
// aggregate revenue by year
const byYear = {};
data.forEach(r => { byYear[r.year] = (byYear[r.year] || 0) + Number(r.revenue || 0); });
const series = Object.keys(byYear).map(y=>({ year: y, revenue: byYear[y] }));


return (
<div className="chart-card">
<h4>Revenue over Years</h4>
<ResponsiveContainer width="100%" height={250}>
<RCLineChart data={series}>
<XAxis dataKey="year" />
<YAxis />
<Tooltip />
<Line type="monotone" dataKey="revenue" />
</RCLineChart>
</ResponsiveContainer>
</div>
);
}
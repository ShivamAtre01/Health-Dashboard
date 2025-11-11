import React from 'react';
import { BarChart as RCBarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';


export default function BarChart({ data }){
// top countries by revenue
const byCountry = {};
data.forEach(r => { byCountry[r.country] = (byCountry[r.country] || 0) + Number(r.revenue || 0); });
const series = Object.keys(byCountry).map(c=>({ country: c, revenue: byCountry[c] }));
series.sort((a,b)=>b.revenue-a.revenue);


return (
<div className="chart-card">
<h4>Top Countries by Revenue</h4>
<ResponsiveContainer width="100%" height={250}>
<RCBarChart data={series.slice(0,10)}>
<XAxis dataKey="country" />
<YAxis />
<Tooltip />
<Bar dataKey="revenue" />
</RCBarChart>
</ResponsiveContainer>
</div>
);
}
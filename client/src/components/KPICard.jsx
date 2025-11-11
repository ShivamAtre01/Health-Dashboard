import React from 'react';
export default function KPICard({ title, value, decimals=0 }){
const v = typeof value === 'number' ? value.toFixed(decimals) : value || '-';
return (
<div className="kpi-card">
<div className="kpi-title">{title}</div>
<div className="kpi-value">{v}</div>
</div>
);
}
import React, { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import KPICard from './components/KPICard';
import LineChart from './components/Charts/LineChart';
import BarChart from './components/Charts/BarChart';
import PieChart from './components/Charts/PieChart';
import { getVaccines, getSummary } from './api';


export default function App(){
const [filters, setFilters] = useState({});
const [kpis, setKpis] = useState({});
const [rows, setRows] = useState([]);


async function load(){
const q = { ...filters, per: 100 };
const [v, s] = await Promise.all([getVaccines(q), getSummary(q)]);
setRows(v.rows || []);
setKpis(s || {});
}


useEffect(()=>{ load(); }, [filters]);


return (
<div className="app-root">
<Sidebar onChange={setFilters} />
<main className="content">
<div className="kpi-row">
<KPICard title="Market Size (USD)" value={kpis.market_size_usd} />
<KPICard title="Avg Price (USD)" value={kpis.avg_price_usd} />
<KPICard title="CAGR (%)" value={kpis.cagr_pct} decimals={2} />
</div>


<div className="charts-grid">
<LineChart data={rows} />
<BarChart data={rows} />
<PieChart data={rows} />
</div>
</main>
</div>
);
}
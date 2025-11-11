const fs = require('fs');
const path = require('path');
const csv = require('csv-parse/sync');
const { calcCAGR } = require('../utils/kpiUtils');

const csvPath = path.join(__dirname, '../data/vaccines.csv');
const raw = fs.readFileSync(csvPath);
const records = csv.parse(raw, { columns: true, skip_empty_lines: true });

function applyFilters(rows, q) {
  return rows.filter(r => {
    if (q.region && r.region !== q.region) return false;
    if (q.brand && r.brand !== q.brand) return false;
    if (q.year && String(r.year) !== String(q.year)) return false;
    return true;
  });
}

exports.getVaccines = (req, res) => {
  try {
    const q = req.query || {};
    let data = applyFilters(records, q);

    // simple sorting
    if (q.sortBy) {
      const dir = q.order === 'asc' ? 1 : -1;
      data.sort((a, b) => (Number(a[q.sortBy]) - Number(b[q.sortBy])) * dir);
    }

    // pagination
    const page = Math.max(1, Number(q.page) || 1);
    const per = Math.max(1, Number(q.per) || 50);
    const total = data.length;
    const start = (page - 1) * per;
    const rows = data.slice(start, start + per);

    res.json({ total, page, per, rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'internal' });
  }
};

exports.getSummary = (req, res) => {
  try {
    const q = req.query || {};
    const data = applyFilters(records, q);

    const totalRevenue = data.reduce((s, r) => s + Number(r.revenue || 0), 0);
    const totalUnits = data.reduce((s, r) => s + Number(r.units_sold || 0), 0);
    const avgPrice = totalUnits ? totalRevenue / totalUnits : 0;

    // CAGR across revenue between min and max year
    const byYear = {};
    data.forEach(r => {
      byYear[r.year] = (byYear[r.year] || 0) + Number(r.revenue || 0);
    });
    const years = Object.keys(byYear).map(Number).sort();

    let cagrPct = 0;
    if (years.length >= 2) {
      const start = byYear[years[0]] || 0;
      const end = byYear[years[years.length - 1]] || 0;
      const n = years[years.length - 1] - years[0];
      cagrPct = calcCAGR(start, end, n) * 100;
    }

    res.json({
      market_size_usd: totalRevenue,
      avg_price_usd: avgPrice,
      cagr_pct: cagrPct,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'internal' });
  }
};

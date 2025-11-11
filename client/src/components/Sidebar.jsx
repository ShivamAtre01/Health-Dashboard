import React, { useEffect, useState } from "react";

export default function Sidebar({ onChange }) {
  const [region, setRegion] = useState("");
  const [brand, setBrand] = useState("");
  const [year, setYear] = useState("");
  const [theme, setTheme] = useState("dark");

  // Trigger parent on filter change
  useEffect(() => {
    onChange({ region, brand, year });
  }, [region, brand, year]);

  // Toggle light/dark mode
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.body.classList.toggle("light-mode", next === "light");
  };

  return (
    <aside className="sidebar">
      <div className="flex justify-between items-center">
        <h3>Filters</h3>
        <button className="btn" onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </div>

      {/* Region Filter */}
      <label>Region</label>
      <select value={region} onChange={(e) => setRegion(e.target.value)}>
        <option value="">All</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="North America">North America</option>
        <option value="South America">South America</option>
        <option value="Africa">Africa</option>
      </select>

      {/* Brand Filter */}
      <label>Brand</label>
      <input
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
        placeholder="e.g. BrandA"
      />

      {/* Year Filter */}
      <label>Year</label>
      <input
        value={year}
        onChange={(e) => setYear(e.target.value)}
        placeholder="e.g. 2023"
        type="number"
      />

      <p className="muted" style={{ marginTop: "12px", fontSize: "12px" }}>
        Filters update automatically.
      </p>
    </aside>
  );
}

"use client";

import { useState, useMemo } from "react";
import Map from "@/lib/components/Map";
import SidePanel from "@/lib/components/SidePanel";
import { euCountries, type EuCountry } from "@/lib/data";

export default function Page() {
  const [selectedCountry, setSelectedCountry] = useState<EuCountry | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  const filteredCountries = useMemo(() => {
    if (!searchTerm) return euCountries;
    return euCountries.filter((c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleCountryClick = (country: EuCountry) => {
    setSelectedCountry(country);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <main className="flex flex-col h-screen w-full bg-gray-1050 text-white">
      {/* Minimal header */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-gray-800">
        <h1 className="text-xl font-bold tracking-tight">
          EU Sanctions Tracker
        </h1>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span>Low</span>
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span>Medium</span>
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span>High</span>
          </div>
          <input
            type="text"
            placeholder="Search country..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="bg-gray-800 text-white px-3 py-1.5 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
          />
        </div>
      </header>

      {/* Map + Side Panel layout */}
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 relative">
          <Map
            countries={filteredCountries}
            selectedCountry={selectedCountry}
            hoveredCountry={hoveredCountry}
            onCountryClick={handleCountryClick}
            onCountryHover={setHoveredCountry}
            searchTerm={searchTerm}
          />
        </div>
        <aside className="w-[28%] min-w-[300px] bg-gray-900 border-l border-gray-800 overflow-y-auto">
          <SidePanel country={selectedCountry} />
        </aside>
      </div>
    </main>
  );
}
// trying

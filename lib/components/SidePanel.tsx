"use client";

import { type EuCountry, getColorByScore } from "@/lib/data";

interface SidePanelProps {
  country: EuCountry | null;
}

export default function SidePanel({ country }: SidePanelProps) {
  if (!country) {
    return (
      <div className="p-6 text-gray-400 flex items-center justify-center h-full">
        <p className="text-center">
          Select a country on the map to view details.
        </p>
      </div>
    );
  }

  const color = getColorByScore(country.sanctionScore);

  return (
    <div className="p-6 space-y-6">
      {/* Country name and score */}
      <div>
        <h2 className="text-2xl font-bold">{country.name}</h2>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-sm text-gray-400">Sanction Score:</span>
          <span
            className="text-lg font-semibold"
            style={{ color }}
          >
            {country.sanctionScore}/100
          </span>
        </div>
      </div>

      {/* Key stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-800 rounded-lg p-3">
          <p className="text-xs text-gray-400 uppercase">Individuals</p>
          <p className="text-xl font-bold">{country.individualsSanctioned}</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-3">
          <p className="text-xs text-gray-400 uppercase">Entities</p>
          <p className="text-xl font-bold">{country.entitiesSanctioned}</p>
        </div>
      </div>

      {/* Date of decision */}
      <div>
        <p className="text-sm text-gray-400">Decision Date</p>
        <p className="text-md">
          {new Date(country.dateOfDecision).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Mini-chart (trend) */}
      <div>
        <p className="text-sm text-gray-400 mb-2">Sanction Score Trend (7 days)</p>
        <div className="flex items-end gap-1 h-20">
          {country.trend.map((value, i) => (
            <div
              key={i}
              className="flex-1 rounded-t"
              style={{
                height: `${(value / 100) * 100}%`,
                backgroundColor: getColorByScore(value),
                opacity: 0.8,
              }}
            />
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          {country.trend.map((_, i) => (
            <span key={i}>D{i + 1}</span>
          ))}
        </div>
      </div>

      {/* Related data / news snippet */}
      <div className="border-t border-gray-700 pt-4">
        <p className="text-sm text-gray-400">Related News</p>
        <p className="text-sm mt-1">
          EU diplomats unanimously agreed to sanction Hamas leaders and
          Israeli settlers on Monday, sparking debate across member states.
          {country.name} has taken a {country.sanctionScore >= 70 ? "strong" : "moderate"}{" "}
          stance.
        </p>
      </div>
    </div>
  );
}

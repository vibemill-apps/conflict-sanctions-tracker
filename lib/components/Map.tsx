"use client";

import { type EuCountry, getColorByScore, getOpacityByScore } from "@/lib/data";

interface MapProps {
  countries: EuCountry[];
  selectedCountry: EuCountry | null;
  hoveredCountry: string | null;
  onCountryClick: (country: EuCountry) => void;
  onCountryHover: (id: string | null) => void;
  searchTerm: string;
}

export default function Map({
  countries,
  selectedCountry,
  hoveredCountry,
  onCountryClick,
  onCountryHover,
  searchTerm,
}: MapProps) {
  const viewBox = "0 0 250 180"; // roughly Europe

  return (
    <svg
      viewBox={viewBox}
      className="w-full h-full"
      style={{ backgroundColor: "#1e293b" }}
    >
      {/* Background grid (optional) */}
      <defs>
        <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#334155" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />

      {/* Country rectangles */}
      {countries.map((country) => {
        const isSelected = selectedCountry?.id === country.id;
        const isHovered = hoveredCountry === country.id;
        const isSearchMatch =
          searchTerm &&
          country.name.toLowerCase().includes(searchTerm.toLowerCase());
        const color = getColorByScore(country.sanctionScore);
        const opacity = getOpacityByScore(country.sanctionScore);

        let strokeColor = "#475569";
        let strokeWidth = 1;
        if (isSelected) {
          strokeColor = "#3b82f6";
          strokeWidth = 3;
        } else if (isHovered || isSearchMatch) {
          strokeColor = "#fbbf24";
          strokeWidth = 2;
        }

        return (
          <g
            key={country.id}
            onClick={() => onCountryClick(country)}
            onMouseEnter={() => onCountryHover(country.id)}
            onMouseLeave={() => onCountryHover(null)}
            style={{ cursor: "pointer" }}
          >
            <rect
              x={country.x}
              y={country.y}
              width={country.width}
              height={country.height}
              rx={4}
              fill={color}
              fillOpacity={opacity}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              className="transition-all duration-200"
            />
            <text
              x={country.x + country.width / 2}
              y={country.y + country.height / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="white"
              fontSize={8}
              fontWeight="bold"
              pointerEvents="none"
            >
              {country.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

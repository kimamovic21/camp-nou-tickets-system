"use client";

import React from "react";

interface Section {
  id: string;
  name: string;
  pricePerTicket: number;
  soldTickets: number;
  totalCapacity: number;
}

interface StadiumMapProps {
  sections: Section[];
  selectedSections: Set<string>;
  onSectionSelect: (sectionId: string) => void;
}

export function StadiumMap({
  sections,
  selectedSections,
  onSectionSelect,
}: StadiumMapProps) {
  const getSectionColor = (section: Section) => {
    if (selectedSections.has(section.id)) return "fill-green-500";
    if (section.soldTickets >= section.totalCapacity)
      return "fill-red-500 cursor-not-allowed";
    return "fill-blue-400 hover:fill-blue-500 cursor-pointer";
  };

  // Group sections by stand
  const north = sections.filter(s => s.name.includes("North"));
  const south = sections.filter(s => s.name.includes("South"));
  const west = sections.filter(s => s.name.includes("West"));
  const east = sections.filter(s => s.name.includes("East"));

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
      <svg
        viewBox="0 0 900 700"
        className="w-full h-auto"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Football Field */}
        <rect x="250" y="200" width="400" height="300" fill="#2d5016" stroke="#fff" strokeWidth="2" />

        {/* Field Lines */}
        <line x1="450" y1="200" x2="450" y2="500" stroke="#fff" strokeWidth="1" />
        <circle cx="450" cy="350" r="30" fill="none" stroke="#fff" strokeWidth="1" />
        <circle cx="450" cy="350" r="3" fill="#fff" />

        {/* North Stand - Regular */}
        {north[0] && (
          <g onClick={() => onSectionSelect(north[0].id)} className={`${getSectionColor(north[0])} transition-all`}>
            <rect x="300" y="50" width="300" height="130" stroke="#000" strokeWidth="2" />
            <text x="450" y="115" textAnchor="middle" className="text-sm font-bold fill-black">
              {north[0].name}
            </text>
            <text x="450" y="135" textAnchor="middle" className="text-xs fill-black">
              €{north[0].pricePerTicket}
            </text>
          </g>
        )}

        {/* North Stand - VIP */}
        {north[1] && (
          <g onClick={() => onSectionSelect(north[1].id)} className={`${getSectionColor(north[1])} transition-all`}>
            <rect x="380" y="175" width="140" height="40" stroke="#000" strokeWidth="1" />
            <text x="450" y="192" textAnchor="middle" className="text-xs font-bold fill-black">
              {north[1].name}
            </text>
            <text x="450" y="205" textAnchor="middle" className="text-xs fill-black">
              €{north[1].pricePerTicket}
            </text>
          </g>
        )}

        {/* South Stand - Regular */}
        {south[0] && (
          <g onClick={() => onSectionSelect(south[0].id)} className={`${getSectionColor(south[0])} transition-all`}>
            <rect x="300" y="520" width="300" height="130" stroke="#000" strokeWidth="2" />
            <text x="450" y="580" textAnchor="middle" className="text-sm font-bold fill-black">
              {south[0].name}
            </text>
            <text x="450" y="600" textAnchor="middle" className="text-xs fill-black">
              €{south[0].pricePerTicket}
            </text>
          </g>
        )}

        {/* South Stand - VIP */}
        {south[1] && (
          <g onClick={() => onSectionSelect(south[1].id)} className={`${getSectionColor(south[1])} transition-all`}>
            <rect x="380" y="505" width="140" height="40" stroke="#000" strokeWidth="1" />
            <text x="450" y="522" textAnchor="middle" className="text-xs font-bold fill-black">
              {south[1].name}
            </text>
            <text x="450" y="535" textAnchor="middle" className="text-xs fill-black">
              €{south[1].pricePerTicket}
            </text>
          </g>
        )}

        {/* West Stand - Regular */}
        {west[0] && (
          <g onClick={() => onSectionSelect(west[0].id)} className={`${getSectionColor(west[0])} transition-all`}>
            <rect x="50" y="250" width="180" height="200" stroke="#000" strokeWidth="2" />
            <text x="140" y="355" textAnchor="middle" className="text-sm font-bold fill-black">
              {west[0].name}
            </text>
            <text x="140" y="375" textAnchor="middle" className="text-xs fill-black">
              €{west[0].pricePerTicket}
            </text>
          </g>
        )}

        {/* West Stand - VIP */}
        {west[1] && (
          <g onClick={() => onSectionSelect(west[1].id)} className={`${getSectionColor(west[1])} transition-all`}>
            <rect x="195" y="315" width="80" height="80" stroke="#000" strokeWidth="1" />
            <text x="235" y="352" textAnchor="middle" className="text-xs font-bold fill-black">
              {west[1].name}
            </text>
            <text x="235" y="365" textAnchor="middle" className="text-xs fill-black">
              €{west[1].pricePerTicket}
            </text>
          </g>
        )}

        {/* East Stand - Regular */}
        {east[0] && (
          <g onClick={() => onSectionSelect(east[0].id)} className={`${getSectionColor(east[0])} transition-all`}>
            <rect x="670" y="250" width="180" height="200" stroke="#000" strokeWidth="2" />
            <text x="760" y="355" textAnchor="middle" className="text-sm font-bold fill-black">
              {east[0].name}
            </text>
            <text x="760" y="375" textAnchor="middle" className="text-xs fill-black">
              €{east[0].pricePerTicket}
            </text>
          </g>
        )}

        {/* East Stand - VIP */}
        {east[1] && (
          <g onClick={() => onSectionSelect(east[1].id)} className={`${getSectionColor(east[1])} transition-all`}>
            <rect x="625" y="315" width="80" height="80" stroke="#000" strokeWidth="1" />
            <text x="665" y="352" textAnchor="middle" className="text-xs font-bold fill-black">
              {east[1].name}
            </text>
            <text x="665" y="365" textAnchor="middle" className="text-xs fill-black">
              €{east[1].pricePerTicket}
            </text>
          </g>
        )}
      </svg>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {sections.map((section) => (
          <div
            key={section.id}
            className="p-3 border rounded bg-gray-50 dark:bg-gray-700 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
            onClick={() => onSectionSelect(section.id)}
          >
            <h4 className="font-semibold text-sm text-gray-900 dark:text-white">{section.name}</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">€{section.pricePerTicket}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {section.totalCapacity - section.soldTickets} / {section.totalCapacity}
            </p>
            <div className="mt-2 w-full bg-gray-300 dark:bg-gray-500 rounded-full h-1.5">
              <div
                className="bg-blue-600 h-1.5 rounded-full"
                style={{
                  width: `${(section.soldTickets / section.totalCapacity) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

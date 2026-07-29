import React from "react";

// Simple SVG radial progress gauge. Pass `value` (0-100) and `label`.
export default function ProgressGauge({ value = 0, label = "Progress" }) {
  const size = 120;
  const stroke = 12;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="progress-gauge" style={{ width: size }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={radius} stroke="#eee" strokeWidth={stroke} fill="none" />
        <circle cx={size/2} cy={size/2} r={radius} stroke="#ff6b6b" strokeWidth={stroke} fill="none" strokeDasharray={circumference} strokeDashoffset={offset} transform={`rotate(-90 ${size/2} ${size/2})`} />
      </svg>
      <div className="gauge-label">
        <div className="gauge-value">{Math.round(value)}%</div>
        <div className="gauge-text">{label}</div>
      </div>
    </div>
  );
}

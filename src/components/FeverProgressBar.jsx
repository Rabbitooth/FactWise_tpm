import React from 'react';

export default function FeverProgressBar({ days }) {
  // days max is 3 effectively for the full bar
  const count = Math.min(days, 3);
  const percentage = (count / 3) * 100;
  
  let color = 'var(--danger)';
  if (count === 1) color = 'var(--warning)';
  if (count === 2) color = 'var(--warning)';
  if (count >= 3) color = 'var(--success)';

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
        <span>Fever Free Days</span>
        <span>{count}/3</span>
      </div>
      <div className="progress-container">
        <div 
          className="progress-bar" 
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

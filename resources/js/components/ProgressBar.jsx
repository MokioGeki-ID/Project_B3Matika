import { useEffect, useState } from 'react';

/**
 * Progress Bar with animated gradient ribbon fill
 * @param {Object} props
 * @param {number} props.value - Progress value (0-100)
 * @param {number} props.max - Maximum value (default: 100)
 * @param {string} props.label - Aria label for accessibility
 * @param {boolean} props.showPercentage - Show percentage text
 * @param {string} props.className - Additional classes
 */
export default function ProgressBar({ 
  value = 0, 
  max = 100, 
  label = 'Progress',
  showPercentage = false,
  className = '' 
}) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(percentage);
    }, 100);
    
    return () => clearTimeout(timer);
  }, [percentage]);
  
  return (
    <div className={className}>
      {showPercentage && (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          marginBottom: '8px',
          fontSize: '0.875rem',
          fontWeight: 600,
          color: 'var(--text-muted)'
        }}>
          <span>{label}</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}
      <div 
        className="progress-bar" 
        role="progressbar"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div 
          className="progress-fill" 
          style={{ width: `${animatedValue}%` }}
        />
      </div>
    </div>
  );
}

import { CheckCircle, Circle, Star, Sparkles } from 'lucide-react';

/**
 * Difficulty Badge Component with semantic colors and icons
 * Never relies on color alone (WCAG compliant)
 * @param {Object} props
 * @param {'easy' | 'medium' | 'hard' | 'expert'} props.level
 * @param {string} props.label - Custom label (optional, defaults based on level)
 * @param {number} props.size - Icon size in pixels (default: 14)
 * @param {string} props.className - Additional classes
 */
export default function DifficultyBadge({ 
  level, 
  label,
  size = 14,
  className = '' 
}) {
  const normalizedLevel = level?.toLowerCase();
  
  // Icon mapping
  const iconMap = {
    easy: CheckCircle,
    medium: Circle,
    hard: Star,
    expert: Sparkles
  };
  
  // Label mapping (Indonesian)
  const labelMap = {
    easy: 'Mudah',
    medium: 'Sedang',
    hard: 'Sulit',
    expert: 'Expert'
  };
  
  const Icon = iconMap[normalizedLevel] || Circle;
  const displayLabel = label || labelMap[normalizedLevel] || 'Sedang';
  const levelClass = `difficulty-${normalizedLevel || 'medium'}`;
  
  return (
    <span className={`difficulty-badge ${levelClass} ${className}`.trim()}>
      <Icon size={size} aria-hidden="true" />
      <span>{displayLabel}</span>
    </span>
  );
}

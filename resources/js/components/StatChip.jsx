/**
 * Stat Chip Component for displaying stats with optional orange highlight
 * @param {Object} props
 * @param {React.ReactNode} props.icon - Icon component (from lucide-react)
 * @param {string | number} props.value - Stat value
 * @param {string} props.label - Stat label
 * @param {boolean} props.orange - Use orange theme for rewards/XP
 * @param {string} props.className - Additional classes
 */
export default function StatChip({ 
  icon, 
  value, 
  label, 
  orange = false,
  className = '' 
}) {
  const chipClass = orange ? 'stat-chip stat-chip-orange' : 'stat-chip';
  
  return (
    <div className={`${chipClass} ${className}`.trim()}>
      {icon && <span className="stat-chip-icon">{icon}</span>}
      {value && <span className="stat-chip-value">{value}</span>}
      {label && <span className="stat-chip-label">{label}</span>}
    </div>
  );
}

import { forwardRef } from 'react';

/**
 * Premium Card Component with glassmorphism and hover effects
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} props.className - Additional classes
 * @param {boolean} props.ribbonBorder - Enable gradient ribbon border on hover
 * @param {boolean} props.featured - Enable animated ribbon border (for featured items)
 * @param {Function} props.onClick - Click handler
 * @param {Object} props.style - Inline styles
 */
const PremiumCard = forwardRef(({ 
  children, 
  className = '', 
  ribbonBorder = false,
  featured = false,
  onClick,
  style,
  ...props 
}, ref) => {
  const baseClass = featured ? 'featured-card' : 'premium-card';
  const ribbonClass = ribbonBorder && !featured ? 'ribbon-border' : '';
  const classes = `${baseClass} ${ribbonClass} ${className}`.trim();
  
  return (
    <div 
      ref={ref}
      className={classes}
      onClick={onClick}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
});

PremiumCard.displayName = 'PremiumCard';

export default PremiumCard;

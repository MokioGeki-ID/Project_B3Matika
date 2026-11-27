/**
 * Skeleton Loading Card
 * @param {Object} props
 * @param {'game' | 'puzzle' | 'default'} props.variant - Card variant to match
 * @param {string} props.className - Additional classes
 */
export default function SkeletonCard({ variant = 'default', className = '' }) {
  if (variant === 'game') {
    return (
      <div className={`skeleton-card ${className}`.trim()}>
        <div style={{ display: 'flex', gap: '14px', marginBottom: '12px' }}>
          <div className="skeleton skeleton-avatar" />
          <div style={{ flex: 1 }}>
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-text" style={{ width: '90%' }} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div className="skeleton" style={{ width: '80px', height: '28px', borderRadius: '9999px' }} />
          <div className="skeleton" style={{ width: '100px', height: '28px', borderRadius: '9999px' }} />
        </div>
      </div>
    );
  }
  
  if (variant === 'puzzle') {
    return (
      <div className={`skeleton-card ${className}`.trim()} style={{ padding: 0 }}>
        <div className="skeleton" style={{ height: '80px', borderRadius: '16px 16px 0 0' }} />
        <div style={{ padding: '16px 18px' }}>
          <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
            <div className="skeleton" style={{ width: '70px', height: '24px', borderRadius: '9999px' }} />
            <div className="skeleton" style={{ width: '60px', height: '24px', borderRadius: '9999px' }} />
          </div>
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-text" style={{ width: '95%' }} />
          <div className="skeleton skeleton-text" style={{ width: '75%' }} />
        </div>
      </div>
    );
  }
  
  // Default skeleton
  return (
    <div className={`skeleton-card ${className}`.trim()}>
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-text" />
      <div className="skeleton skeleton-text" style={{ width: '90%' }} />
      <div className="skeleton skeleton-text" style={{ width: '70%' }} />
    </div>
  );
}

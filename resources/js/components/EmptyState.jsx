/**
 * Empty State Component with friendly illustration and CTA
 * @param {Object} props
 * @param {string} props.title - Main title
 * @param {string} props.description - Description text
 * @param {React.ReactNode} props.illustration - SVG or emoji illustration
 * @param {React.ReactNode} props.action - CTA button or link
 * @param {string} props.className - Additional classes
 */
export default function EmptyState({ 
  title = 'Tidak ada data',
  description = 'Belum ada item untuk ditampilkan.',
  illustration = '📦',
  action,
  className = '' 
}) {
  return (
    <div className={`empty-state ${className}`.trim()}>
      <div className="empty-state-illustration">
        {typeof illustration === 'string' ? (
          <div style={{ fontSize: '5rem', lineHeight: 1 }}>{illustration}</div>
        ) : (
          illustration
        )}
      </div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-description">{description}</p>
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  );
}

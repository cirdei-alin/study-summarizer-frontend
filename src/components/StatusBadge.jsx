const STATUS_LABELS = {
  pending: 'Fără rezumat',
  summarized: 'Rezumat',
}

function StatusBadge({ status }) {
  return (
    <span className={`badge status-${status}`}>
      {STATUS_LABELS[status] ?? status}
    </span>
  )
}

export default StatusBadge

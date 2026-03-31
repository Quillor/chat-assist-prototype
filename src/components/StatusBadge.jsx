const colorMap = {
  'Active': '#22c55e',
  'Draft': '#6b7280',
  'In Progress': '#f59e0b',
  'Paused': '#ef4444',
};

export default function StatusBadge({ status }) {
  const bg = colorMap[status] || '#6b7280';

  return (
    <span
      className="inline-block px-2 py-[2px] rounded text-white text-[11px] font-semibold uppercase"
      style={{ backgroundColor: bg }}
    >
      {status}
    </span>
  );
}

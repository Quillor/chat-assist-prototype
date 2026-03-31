const modules = [
  'Add Trigger',
  'Add Message',
  'Add Filter',
  'Add Message Template',
  'Change Patient Channel Status',
];

export default function ModulePalette() {
  return (
    <aside className="w-[220px] min-w-[220px] bg-ca-sidebar h-full p-4">
      <p className="text-[12px] font-semibold uppercase text-ca-text-secondary mb-3 tracking-wide">
        Modules
      </p>
      <div className="flex flex-col gap-2">
        {modules.map((mod) => (
          <div
            key={mod}
            className="bg-ca-hover border-l-[3px] border-ca-blue rounded px-3 py-[10px] text-white text-[13px] cursor-default"
          >
            <div className="flex items-center gap-2">
              <div className="w-[20px] h-[20px] bg-ca-sidebar rounded" />
              <span>{mod}</span>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

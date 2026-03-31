import { useState, useEffect, useRef } from 'react';
import StatusBadge from './StatusBadge';

const columnLabels = {
  name: 'Name',
  triggerType: 'Trigger Type',
  description: 'Description',
  method: 'Method',
  lastUpdate: 'Last Update',
  category: 'Category',
  group: 'Group',
  status: 'Status',
  actions: 'Actions',
  manage: 'Manage',
};

export default function ConversationTable({ columns, data, onManage }) {
  const [openMenu, setOpenMenu] = useState(null);
  const tableRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (tableRef.current && !tableRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = (e, id) => {
    e.stopPropagation();
    setOpenMenu(openMenu === id ? null : id);
  };

  return (
    <div className="w-full overflow-x-auto" ref={tableRef}>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-ca-border">
            {columns.map((col) => (
              <th
                key={col}
                className="px-3 py-2 text-[12px] font-semibold uppercase text-ca-text-secondary"
              >
                {columnLabels[col] || col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr
              key={row.id}
              className="border-b border-ca-border hover:bg-ca-hover transition-colors h-[48px]"
            >
              {columns.map((col) => (
                <td key={col} className="px-3 py-2 text-[13px] text-white">
                  {col === 'status' ? (
                    <StatusBadge status={row.status} />
                  ) : col === 'actions' ? (
                    <div className="relative">
                      <button
                        onClick={(e) => toggleMenu(e, row.id)}
                        className="text-ca-text-secondary hover:text-white text-[18px] px-2"
                      >
                        ⋮
                      </button>
                      {openMenu === row.id && (
                        <div className="absolute right-0 top-6 bg-ca-sidebar border border-ca-border rounded z-10 min-w-[140px]">
                          {['Edit', 'Duplicate', 'View History', 'Delete'].map((action) => (
                            <button
                              key={action}
                              className="block w-full text-left px-3 py-2 text-[13px] text-white hover:bg-ca-hover"
                              onClick={() => setOpenMenu(null)}
                            >
                              {action}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : col === 'manage' ? (
                    <button
                      onClick={() => onManage && onManage(row.id)}
                      className="border border-ca-blue text-ca-blue text-[12px] px-3 py-1 rounded hover:bg-ca-blue hover:text-white transition-colors"
                    >
                      Manage
                    </button>
                  ) : (
                    row[col]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

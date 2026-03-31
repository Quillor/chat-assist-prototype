import { useState } from 'react';
import ModulePalette from '../components/ModulePalette';

export default function BuilderCanvas() {
  const [name, setName] = useState('Conversation Name');
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="h-screen flex flex-col">
      <div className="w-full h-[56px] bg-ca-sidebar flex items-center justify-between px-4">
        <div>
          {isEditing ? (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setIsEditing(false)}
              autoFocus
              className="bg-ca-hover border border-ca-border rounded px-2 py-1 text-white text-[14px] outline-none focus:border-ca-blue"
            />
          ) : (
            <span
              className="text-white text-[14px] cursor-pointer hover:text-ca-text-secondary"
              onClick={() => setIsEditing(true)}
            >
              {name}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => alert('Test mode not available in prototype.')}
            className="border border-ca-blue text-ca-blue text-[13px] px-4 py-[6px] rounded hover:bg-ca-blue hover:text-white transition-colors"
          >
            Test
          </button>
          <button
            onClick={() => alert('Conversation published!')}
            className="bg-ca-blue text-white text-[13px] px-4 py-[6px] rounded hover:bg-ca-blue-hover transition-colors"
          >
            Publish
          </button>
        </div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <ModulePalette />
        <main className="flex-1 bg-ca-bg flex items-center justify-center">
          <div className="border-2 border-dashed border-ca-border rounded w-[320px] h-[180px] flex flex-col items-center justify-center">
            <span className="text-[32px] text-ca-blue mb-2">+</span>
            <span className="text-[14px] text-ca-text-secondary">
              Add a Trigger to get started
            </span>
          </div>
        </main>
      </div>
    </div>
  );
}

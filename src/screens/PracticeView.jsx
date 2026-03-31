import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNav from '../components/TopNav';
import Sidebar from '../components/Sidebar';
import ConversationTable from '../components/ConversationTable';
import { conversations } from '../data/conversations';

export default function PracticeView() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('conversations');

  return (
    <div className="h-screen flex flex-col">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 bg-ca-bg p-6 overflow-auto">
          <div className="flex items-center gap-4 mb-4 border-b border-ca-border pb-2">
            <button
              onClick={() => setActiveTab('conversations')}
              className={`text-[14px] pb-2 ${
                activeTab === 'conversations'
                  ? 'text-white border-b-2 border-ca-blue font-semibold'
                  : 'text-ca-text-secondary'
              }`}
            >
              Conversations
            </button>
            <button
              onClick={() => setActiveTab('templates')}
              className={`text-[14px] pb-2 ${
                activeTab === 'templates'
                  ? 'text-white border-b-2 border-ca-blue font-semibold'
                  : 'text-ca-text-secondary'
              }`}
            >
              Templates
            </button>
          </div>

          <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <button className="bg-ca-sidebar text-ca-text-secondary text-[12px] px-3 py-[6px] rounded border border-ca-border">
                Category ▾
              </button>
              <button className="bg-ca-sidebar text-ca-text-secondary text-[12px] px-3 py-[6px] rounded border border-ca-border">
                Status ▾
              </button>
              <button className="bg-ca-sidebar text-ca-text-secondary text-[12px] px-3 py-[6px] rounded border border-ca-border">
                Method ▾
              </button>
              <input
                type="text"
                placeholder="Search..."
                className="bg-ca-sidebar border border-ca-border rounded px-3 py-[6px] text-[13px] text-white placeholder-ca-text-secondary w-[200px]"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('/builder/step-1')}
                className="border border-ca-blue text-ca-blue text-[13px] px-4 py-[6px] rounded hover:bg-ca-blue hover:text-white transition-colors"
              >
                Create New
              </button>
              <button
                onClick={() => navigate('/deploy')}
                className="bg-ca-blue text-white text-[13px] px-4 py-[6px] rounded hover:bg-ca-blue-hover transition-colors"
              >
                Deploy ALL to LIVE
              </button>
            </div>
          </div>

          <ConversationTable
            columns={['name', 'triggerType', 'description', 'method', 'lastUpdate', 'category', 'status', 'actions']}
            data={conversations}
          />
        </main>
      </div>
    </div>
  );
}

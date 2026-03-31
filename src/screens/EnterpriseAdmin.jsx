import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import TopNav from '../components/TopNav';
import Sidebar from '../components/Sidebar';
import ConversationTable from '../components/ConversationTable';
import { conversations } from '../data/conversations';

export default function EnterpriseAdmin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showBanner, setShowBanner] = useState(location.state?.deploySuccess || false);

  return (
    <div className="h-screen flex flex-col">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 bg-ca-bg overflow-auto">
          {showBanner && (
            <div className="bg-[#22c55e] text-white px-4 py-3 flex items-center justify-between text-[13px]">
              <span>All conversations deployed to LIVE successfully.</span>
              <button
                onClick={() => setShowBanner(false)}
                className="text-white text-[18px] hover:opacity-80"
              >
                ✕
              </button>
            </div>
          )}

          <div className="bg-ca-sidebar px-6 py-4">
            <h1 className="text-[18px] font-semibold text-white">Enterprise Admin Console</h1>
            <p className="text-[13px] text-ca-text-secondary">Chat Assist Manager</p>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-end mb-4 gap-2">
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

            <ConversationTable
              columns={['name', 'triggerType', 'description', 'method', 'lastUpdate', 'category', 'group', 'status', 'manage', 'actions']}
              data={conversations}
              onManage={() => navigate('/deploy')}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

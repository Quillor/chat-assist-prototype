import { useNavigate } from 'react-router-dom';
import TopNav from '../components/TopNav';
import Sidebar from '../components/Sidebar';
import ConversationTable from '../components/ConversationTable';
import { conversations } from '../data/conversations';

export default function DeployOverview() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 bg-ca-bg p-6 overflow-auto">
          <p className="text-[13px] text-ca-text-secondary mb-2">
            Chat Assist (Enterprise User View)
          </p>

          <div className="flex items-center justify-end mb-4">
            <button
              onClick={() => navigate('/deploy-confirm')}
              className="bg-ca-blue text-white text-[13px] px-4 py-[6px] rounded hover:bg-ca-blue-hover transition-colors"
            >
              Deploy ALL to LIVE
            </button>
          </div>

          <ConversationTable
            columns={['name', 'triggerType', 'description', 'method', 'lastUpdate', 'category', 'status']}
            data={conversations}
          />

          <button
            onClick={() => navigate('/enterprise')}
            className="mt-4 text-ca-blue text-[13px] hover:underline"
          >
            ← Back to Enterprise
          </button>
        </main>
      </div>
    </div>
  );
}

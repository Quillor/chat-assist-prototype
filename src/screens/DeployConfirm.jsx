import { useNavigate } from 'react-router-dom';
import TopNav from '../components/TopNav';
import Sidebar from '../components/Sidebar';
import ConversationTable from '../components/ConversationTable';
import { conversations } from '../data/conversations';

export default function DeployConfirm() {
  const navigate = useNavigate();

  const handleDeploy = () => {
    navigate('/enterprise', { state: { deploySuccess: true } });
  };

  return (
    <div className="h-screen flex flex-col">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 bg-ca-bg p-6 overflow-auto">
          <p className="text-[13px] text-ca-text-secondary mb-4">
            Chat Assist (Enterprise User View)
          </p>

          <ConversationTable
            columns={['name', 'triggerType', 'description', 'method', 'lastUpdate', 'category', 'status']}
            data={conversations}
          />

          <div className="bg-ca-sidebar rounded p-4 mt-6">
            <p className="text-[14px] text-white mb-4">
              You are about to deploy all conversations to LIVE. This action will push to all practice groups and cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => navigate('/deploy')}
                className="border border-ca-blue text-ca-blue text-[13px] px-4 py-[6px] rounded hover:bg-ca-blue hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeploy}
                className="bg-ca-blue text-white text-[13px] px-4 py-[6px] rounded hover:bg-ca-blue-hover transition-colors"
              >
                Deploy
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

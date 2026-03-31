import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNav from '../components/TopNav';
import ModulePalette from '../components/ModulePalette';

const steps = ['Conversation Type', 'Trigger Type', 'Setup', 'Configuration'];

export default function BuilderStep1() {
  const navigate = useNavigate();
  const [convName, setConvName] = useState('');
  const [convType, setConvType] = useState('');

  return (
    <div className="h-screen flex flex-col">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        <ModulePalette />
        <main className="flex-1 bg-ca-bg p-8 overflow-auto">
          <div className="flex items-center gap-3 mb-8">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <div
                  className={`w-[28px] h-[28px] rounded-full flex items-center justify-center text-[12px] font-semibold ${
                    i === 0
                      ? 'bg-ca-blue text-white'
                      : 'border border-ca-border text-ca-text-secondary'
                  }`}
                >
                  {i + 1}
                </div>
                <span
                  className={`text-[13px] ${
                    i === 0 ? 'text-white font-semibold' : 'text-ca-text-secondary'
                  }`}
                >
                  {step}
                </span>
                {i < steps.length - 1 && (
                  <span className="text-ca-text-secondary mx-1">→</span>
                )}
              </div>
            ))}
          </div>

          <h2 className="text-[18px] font-semibold text-white mb-6">
            What do you want to make?
          </h2>

          <div className="mb-6">
            <label className="block text-[13px] text-ca-text-secondary mb-2">
              Conversation Name
            </label>
            <input
              type="text"
              value={convName}
              onChange={(e) => setConvName(e.target.value)}
              className="w-full bg-ca-sidebar border border-ca-border rounded px-3 py-2 text-white text-[13px] outline-none focus:border-ca-blue"
            />
          </div>

          <div className="mb-8">
            <label className="block text-[13px] text-ca-text-secondary mb-3">
              Conversation Type
            </label>
            <div className="flex flex-col gap-3">
              {['SMS Text', 'Appointment', 'Onboarding'].map((type) => (
                <label key={type} className="flex items-center gap-3 cursor-pointer" onClick={() => setConvType(type)}>
                  <div
                    className={`w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center ${
                      convType === type ? 'border-ca-blue' : 'border-ca-border'
                    }`}
                  >
                    {convType === type && (
                      <div className="w-[10px] h-[10px] rounded-full bg-ca-blue" />
                    )}
                  </div>
                  <span className="text-[13px] text-white">
                    {type}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/enterprise')}
              className="text-ca-blue text-[13px] hover:underline"
            >
              Cancel
            </button>
            <button
              onClick={() => navigate('/builder/step-2')}
              className="bg-ca-blue text-white text-[13px] px-5 py-[6px] rounded hover:bg-ca-blue-hover transition-colors"
            >
              Next →
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

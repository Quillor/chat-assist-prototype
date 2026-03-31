import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNav from '../components/TopNav';
import ModulePalette from '../components/ModulePalette';

const steps = ['Conversation Type', 'Trigger Type', 'Setup', 'Configuration'];

export default function BuilderStep2() {
  const navigate = useNavigate();
  const [triggerType, setTriggerType] = useState('');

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
                    i <= 1
                      ? 'bg-ca-blue text-white'
                      : 'border border-ca-border text-ca-text-secondary'
                  }`}
                >
                  {i + 1}
                </div>
                <span
                  className={`text-[13px] ${
                    i <= 1 ? 'text-white font-semibold' : 'text-ca-text-secondary'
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

          <h2 className="text-[18px] font-semibold text-white mb-2">Trigger Type</h2>
          <p className="text-[14px] text-ca-text-secondary mb-6">
            When do you want to send this?
          </p>

          <div className="mb-8">
            <div className="flex flex-col gap-3">
              {[
                'Appointment Scheduled',
                'Appointment Reminder (24 hours before)',
                'New Patient Registration',
                'Manual Send',
              ].map((type) => (
                <label key={type} className="flex items-center gap-3 cursor-pointer" onClick={() => setTriggerType(type)}>
                  <div
                    className={`w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center ${
                      triggerType === type ? 'border-ca-blue' : 'border-ca-border'
                    }`}
                  >
                    {triggerType === type && (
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
              onClick={() => navigate('/builder/step-1')}
              className="border border-ca-blue text-ca-blue text-[13px] px-4 py-[6px] rounded hover:bg-ca-blue hover:text-white transition-colors"
            >
              ← Back
            </button>
            <button
              onClick={() => navigate('/builder/canvas')}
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

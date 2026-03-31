import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PracticeView from './screens/PracticeView';
import EnterpriseAdmin from './screens/EnterpriseAdmin';
import DeployOverview from './screens/DeployOverview';
import DeployConfirm from './screens/DeployConfirm';
import BuilderStep1 from './screens/BuilderStep1';
import BuilderStep2 from './screens/BuilderStep2';
import BuilderCanvas from './screens/BuilderCanvas';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/practice" replace />} />
        <Route path="/practice" element={<PracticeView />} />
        <Route path="/enterprise" element={<EnterpriseAdmin />} />
        <Route path="/deploy" element={<DeployOverview />} />
        <Route path="/deploy-confirm" element={<DeployConfirm />} />
        <Route path="/builder/step-1" element={<BuilderStep1 />} />
        <Route path="/builder/step-2" element={<BuilderStep2 />} />
        <Route path="/builder/canvas" element={<BuilderCanvas />} />
      </Routes>
    </BrowserRouter>
  );
}

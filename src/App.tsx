import { Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { Dashboard } from "./pages/Dashboard";
import { DeterminationTest } from "./pages/DeterminationTest";
import { ConfigDetailPage } from "./pages/ConfigDetailPage";
import { LabelConfigurator } from "./pages/LabelConfigurator";
import { InboundDelivery } from "./pages/InboundDelivery";
import { OutboundDelivery } from "./pages/OutboundDelivery";
import { Packing } from "./pages/Packing";
import { Picking } from "./pages/Picking";
import { Receiving } from "./pages/Receiving";

export default function App() {
  return (
    // <AppLayout user={{ name: "Configurator User", role: "Configurator" }}>
    <AppLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/labelConfigurator" element={<LabelConfigurator />} />
        <Route path="/determination" element={<DeterminationTest />} />
        <Route path="/config/new" element={<ConfigDetailPage />} />
        <Route path="/config/:configId" element={<ConfigDetailPage />} />
        <Route path="/inboundDelivery" element={<InboundDelivery />} />
        <Route path="/outboundDelivery" element={<OutboundDelivery />} />
        <Route path="/packing" element={<Packing />} />
        <Route path="/picking" element={<Picking />} />
        <Route path="/receiving" element={<Receiving />} />
        {/* Optional: 404 fallback */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AppLayout>
  );
}

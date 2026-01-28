import { Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { Dashboard } from "./pages/Dashboard";
import { DeterminationTest } from "./pages/DeterminationTest";
import { ConfigDetailPage } from "./pages/ConfigDetailPage";
import { LabelConfigurator } from "./pages/LabelConfigurator";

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

        {/* Optional: 404 fallback */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AppLayout>
  );
}

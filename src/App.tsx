import { useState, useCallback } from "react";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import FieldStatusView from "./components/FieldStatusView";
import TelemetryChart from "./components/TelemetryChart";
import NodeTable from "./components/NodeTable";
import LoadingScreen from "./components/LoadingScreen";
import { sensorNodes, telemetryHistory } from "./data/mockData";
import { RefreshCw, Leaf } from "lucide-react";

function App() {
  const [loading, setLoading] = useState(true);

  const handleFinishLoading = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <>
      {loading && <LoadingScreen onFinish={handleFinishLoading} />}

      <div className={`min-h-screen bg-surface ${!loading ? "dashboard-enter" : "opacity-0"}`}>
        <Header />

        <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Summary Cards */}
          <SummaryCards nodes={sensorNodes} />

          {/* Field Status + Telemetry Chart */}
          <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
            <div className="xl:col-span-3">
              <FieldStatusView nodes={sensorNodes} />
            </div>
            <div className="xl:col-span-2">
              <TelemetryChart data={telemetryHistory} />
            </div>
          </div>

          {/* Node Detail Table */}
          <NodeTable nodes={sensorNodes} />
        </main>

        {/* Footer */}
        <footer className="max-w-[1440px] mx-auto px-6 pb-8 pt-2">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
            <div className="flex items-center gap-1.5">
              <Leaf className="w-3.5 h-3.5 text-leaf-500" strokeWidth={2} />
              <span>AgriSense WSN v1.0 — Smart Agriculture Monitoring</span>
            </div>
            <div className="flex items-center gap-1.5">
              <RefreshCw className="w-3 h-3" strokeWidth={2} />
              <span>Data diperbarui setiap 5 menit</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;

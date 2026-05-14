import {
  Droplets,
  Thermometer,
  Battery,
  MapPin,
  Clock,
} from "lucide-react";
import type { SensorNode } from "../data/mockData";

interface Props {
  nodes: SensorNode[];
}

const statusConfig = {
  Optimal: {
    border: "border-leaf-300",
    bg: "bg-leaf-50",
    badge: "bg-leaf-100 text-leaf-700",
    dot: "bg-leaf-500",
    label: "Optimal",
  },
  "Perlu Irigasi": {
    border: "border-soil-300",
    bg: "bg-soil-50",
    badge: "bg-soil-100 text-soil-700",
    dot: "bg-soil-500",
    label: "Perlu Irigasi",
  },
  Kritis: {
    border: "border-terra-300",
    bg: "bg-terra-50",
    badge: "bg-terra-100 text-terra-600",
    dot: "bg-terra-500",
    label: "Kritis",
  },
};

function BatteryIndicator({ level }: { level: number }) {
  const color =
    level > 50 ? "bg-leaf-500" : level > 20 ? "bg-soil-500" : "bg-terra-500";
  return (
    <div className="flex items-center gap-1.5">
      <Battery className="w-3.5 h-3.5 text-muted" strokeWidth={1.75} />
      <div className="w-14 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all duration-500`}
          style={{ width: `${level}%` }}
        />
      </div>
      <span className="text-xs text-muted">{level}%</span>
    </div>
  );
}

function timeAgo(timestamp: string): string {
  const diff = Date.now() - new Date(timestamp).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Baru saja";
  if (mins < 60) return `${mins} menit lalu`;
  return `${Math.floor(mins / 60)} jam lalu`;
}

export default function FieldStatusView({ nodes }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-leaf-600" strokeWidth={2} />
          <h2 className="text-sm font-semibold text-gray-900">
            Status Lahan
          </h2>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-leaf-500" />
            Optimal
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-soil-500" />
            Perlu Irigasi
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-terra-500" />
            Kritis
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {nodes.map((node) => {
          const cfg = statusConfig[node.status];
          return (
            <div
              key={node.node_id}
              className={`rounded-xl border-2 ${cfg.border} ${cfg.bg} p-4 card-hover cursor-default`}
            >
              {/* Top row: ID + badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-semibold text-gray-600">
                  {node.node_id}
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${cfg.badge}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                  {cfg.label}
                </span>
              </div>

              {/* Location */}
              <p className="text-sm font-semibold text-gray-800 mb-3">
                {node.location}
              </p>

              {/* Readings grid */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-water-500" strokeWidth={1.75} />
                  <span className="text-xs text-gray-600">
                    <span className="font-semibold text-gray-900">{node.soil_moisture}%</span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Thermometer className="w-3.5 h-3.5 text-soil-500" strokeWidth={1.75} />
                  <span className="text-xs text-gray-600">
                    <span className="font-semibold text-gray-900">{node.temperature}°C</span>
                  </span>
                </div>
              </div>

              {/* Bottom: battery + last update */}
              <div className="flex items-center justify-between pt-2 border-t border-gray-200/50">
                <BatteryIndicator level={node.battery_level} />
                <span className="flex items-center gap-1 text-xs text-muted">
                  <Clock className="w-3 h-3" strokeWidth={1.75} />
                  {timeAgo(node.last_update)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

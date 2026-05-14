import {
  Droplets,
  Thermometer,
  Battery,
  Wifi,
  Clock,
} from "lucide-react";
import type { SensorNode } from "../data/mockData";

interface Props {
  nodes: SensorNode[];
}

const statusStyles = {
  Optimal: "bg-leaf-100 text-leaf-700",
  "Perlu Irigasi": "bg-soil-100 text-soil-700",
  Kritis: "bg-terra-100 text-terra-600",
};

function BatteryBar({ level }: { level: number }) {
  const color =
    level > 50
      ? "bg-leaf-500"
      : level > 20
      ? "bg-soil-500"
      : "bg-terra-500";
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all duration-700`}
          style={{ width: `${level}%` }}
        />
      </div>
      <span className="text-xs font-medium text-gray-600 w-8">{level}%</span>
    </div>
  );
}

function formatTime(timestamp: string): string {
  return new Date(timestamp).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function NodeTable({ nodes }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex items-center gap-2 mb-5">
        <Wifi className="w-4 h-4 text-leaf-600" strokeWidth={2} />
        <h2 className="text-sm font-semibold text-gray-900">
          Detail Sensor Node
        </h2>
        <span className="ml-auto text-xs text-muted bg-gray-50 px-2 py-0.5 rounded-full">
          {nodes.length} node
        </span>
      </div>

      <div className="overflow-x-auto -mx-5 px-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left text-xs font-medium text-muted pb-3 pr-4">
                Node
              </th>
              <th className="text-left text-xs font-medium text-muted pb-3 pr-4">
                Lokasi
              </th>
              <th className="text-center text-xs font-medium text-muted pb-3 px-2">
                <Droplets className="w-3.5 h-3.5 mx-auto text-water-400" strokeWidth={1.75} />
              </th>
              <th className="text-center text-xs font-medium text-muted pb-3 px-2">
                <Thermometer className="w-3.5 h-3.5 mx-auto text-soil-400" strokeWidth={1.75} />
              </th>
              <th className="text-left text-xs font-medium text-muted pb-3 px-2">
                <Battery className="w-3.5 h-3.5 text-muted" strokeWidth={1.75} />
              </th>
              <th className="text-center text-xs font-medium text-muted pb-3 px-2">
                Status
              </th>
              <th className="text-right text-xs font-medium text-muted pb-3 pl-2">
                <Clock className="w-3.5 h-3.5 ml-auto text-muted" strokeWidth={1.75} />
              </th>
            </tr>
          </thead>
          <tbody>
            {nodes.map((node, i) => (
              <tr
                key={node.node_id}
                className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${
                  i === nodes.length - 1 ? "border-b-0" : ""
                }`}
              >
                <td className="py-3 pr-4">
                  <span className="text-xs font-mono font-semibold text-gray-700">
                    {node.node_id}
                  </span>
                </td>
                <td className="py-3 pr-4">
                  <span className="text-sm text-gray-700">{node.location}</span>
                </td>
                <td className="py-3 px-2 text-center">
                  <span className="text-sm font-semibold text-gray-800">
                    {node.soil_moisture}%
                  </span>
                </td>
                <td className="py-3 px-2 text-center">
                  <span className="text-sm font-semibold text-gray-800">
                    {node.temperature}°C
                  </span>
                </td>
                <td className="py-3 px-2">
                  <BatteryBar level={node.battery_level} />
                </td>
                <td className="py-3 px-2 text-center">
                  <span
                    className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                      statusStyles[node.status]
                    }`}
                  >
                    {node.status}
                  </span>
                </td>
                <td className="py-3 pl-2 text-right">
                  <span className="text-xs text-muted">
                    {formatTime(node.last_update)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

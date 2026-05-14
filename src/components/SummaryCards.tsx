import { Droplets, Thermometer, Radio, AlertTriangle } from "lucide-react";
import type { SensorNode } from "../data/mockData";

interface Props {
  nodes: SensorNode[];
}

export default function SummaryCards({ nodes }: Props) {
  const avgMoisture = Math.round(
    nodes.reduce((sum, n) => sum + n.soil_moisture, 0) / nodes.length
  );
  const avgTemp = (
    nodes.reduce((sum, n) => sum + n.temperature, 0) / nodes.length
  ).toFixed(1);
  const activeNodes = nodes.filter((n) => n.status !== "Kritis").length;
  const irrigationWarnings = nodes.filter(
    (n) => n.status === "Perlu Irigasi" || n.status === "Kritis"
  ).length;

  const cards = [
    {
      label: "Rata-rata Kelembaban Tanah",
      value: `${avgMoisture}%`,
      icon: Droplets,
      iconBg: "bg-water-50",
      iconColor: "text-water-500",
      accent: "border-water-200",
      sub: avgMoisture > 60 ? "Level baik" : "Perlu perhatian",
      subColor: avgMoisture > 60 ? "text-leaf-600" : "text-soil-600",
    },
    {
      label: "Rata-rata Suhu Lahan",
      value: `${avgTemp}°C`,
      icon: Thermometer,
      iconBg: "bg-soil-50",
      iconColor: "text-soil-500",
      accent: "border-soil-200",
      sub: Number(avgTemp) < 32 ? "Normal" : "Panas tinggi",
      subColor: Number(avgTemp) < 32 ? "text-leaf-600" : "text-terra-600",
    },
    {
      label: "Node Aktif",
      value: `${activeNodes}/${nodes.length}`,
      icon: Radio,
      iconBg: "bg-leaf-50",
      iconColor: "text-leaf-500",
      accent: "border-leaf-200",
      sub: "Terhubung",
      subColor: "text-leaf-600",
    },
    {
      label: "Peringatan Irigasi",
      value: `${irrigationWarnings}`,
      icon: AlertTriangle,
      iconBg: irrigationWarnings > 0 ? "bg-soil-50" : "bg-leaf-50",
      iconColor: irrigationWarnings > 0 ? "text-soil-500" : "text-leaf-500",
      accent: irrigationWarnings > 0 ? "border-soil-300" : "border-leaf-200",
      sub: irrigationWarnings > 0 ? "Butuh tindakan" : "Semua aman",
      subColor: irrigationWarnings > 0 ? "text-soil-600" : "text-leaf-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`bg-white rounded-2xl p-5 border-l-4 ${card.accent} shadow-sm card-hover`}
        >
          <div className="flex items-start justify-between mb-3">
            <div className={`w-10 h-10 ${card.iconBg} rounded-xl flex items-center justify-center`}>
              <card.icon className={`w-5 h-5 ${card.iconColor}`} strokeWidth={1.75} />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-0.5">{card.value}</p>
          <p className="text-xs text-muted mb-1.5">{card.label}</p>
          <p className={`text-xs font-medium ${card.subColor}`}>{card.sub}</p>
        </div>
      ))}
    </div>
  );
}

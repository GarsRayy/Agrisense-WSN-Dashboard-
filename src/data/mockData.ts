export interface SensorNode {
  node_id: string;
  location: string;
  soil_moisture: number;
  temperature: number;
  humidity: number;
  battery_level: number;
  status: "Optimal" | "Perlu Irigasi" | "Kritis";
  last_update: string;
  signal_strength: number;
}

export interface TelemetryPoint {
  time: string;
  avg_moisture: number;
  avg_temperature: number;
}

export const sensorNodes: SensorNode[] = [
  {
    node_id: "NODE-BLOK-A1",
    location: "Blok A - Jagung",
    soil_moisture: 72,
    temperature: 28.5,
    humidity: 68,
    battery_level: 94,
    status: "Optimal",
    last_update: "2026-05-14T14:30:00+07:00",
    signal_strength: 92,
  },
  {
    node_id: "NODE-BLOK-A2",
    location: "Blok A - Padi",
    soil_moisture: 65,
    temperature: 29.1,
    humidity: 72,
    battery_level: 87,
    status: "Optimal",
    last_update: "2026-05-14T14:28:00+07:00",
    signal_strength: 88,
  },
  {
    node_id: "NODE-BLOK-B1",
    location: "Blok B - Kedelai",
    soil_moisture: 38,
    temperature: 31.2,
    humidity: 55,
    battery_level: 73,
    status: "Perlu Irigasi",
    last_update: "2026-05-14T14:25:00+07:00",
    signal_strength: 76,
  },
  {
    node_id: "NODE-BLOK-B2",
    location: "Blok B - Cabai",
    soil_moisture: 45,
    temperature: 30.8,
    humidity: 58,
    battery_level: 62,
    status: "Perlu Irigasi",
    last_update: "2026-05-14T14:27:00+07:00",
    signal_strength: 81,
  },
  {
    node_id: "NODE-BLOK-C1",
    location: "Blok C - Tomat",
    soil_moisture: 22,
    temperature: 33.4,
    humidity: 42,
    battery_level: 15,
    status: "Kritis",
    last_update: "2026-05-14T14:20:00+07:00",
    signal_strength: 45,
  },
  {
    node_id: "NODE-BLOK-C2",
    location: "Blok C - Sayuran",
    soil_moisture: 78,
    temperature: 27.3,
    humidity: 75,
    battery_level: 91,
    status: "Optimal",
    last_update: "2026-05-14T14:29:00+07:00",
    signal_strength: 95,
  },
];

export const telemetryHistory: TelemetryPoint[] = [
  { time: "00:00", avg_moisture: 68, avg_temperature: 24.2 },
  { time: "01:00", avg_moisture: 67, avg_temperature: 23.8 },
  { time: "02:00", avg_moisture: 66, avg_temperature: 23.5 },
  { time: "03:00", avg_moisture: 65, avg_temperature: 23.1 },
  { time: "04:00", avg_moisture: 64, avg_temperature: 22.8 },
  { time: "05:00", avg_moisture: 63, avg_temperature: 23.0 },
  { time: "06:00", avg_moisture: 62, avg_temperature: 24.5 },
  { time: "07:00", avg_moisture: 60, avg_temperature: 26.2 },
  { time: "08:00", avg_moisture: 58, avg_temperature: 27.8 },
  { time: "09:00", avg_moisture: 55, avg_temperature: 29.1 },
  { time: "10:00", avg_moisture: 52, avg_temperature: 30.5 },
  { time: "11:00", avg_moisture: 49, avg_temperature: 31.8 },
  { time: "12:00", avg_moisture: 46, avg_temperature: 32.4 },
  { time: "13:00", avg_moisture: 44, avg_temperature: 33.1 },
  { time: "14:00", avg_moisture: 43, avg_temperature: 33.4 },
  { time: "15:00", avg_moisture: 45, avg_temperature: 32.8 },
  { time: "16:00", avg_moisture: 48, avg_temperature: 31.5 },
  { time: "17:00", avg_moisture: 52, avg_temperature: 30.2 },
  { time: "18:00", avg_moisture: 56, avg_temperature: 28.8 },
  { time: "19:00", avg_moisture: 60, avg_temperature: 27.5 },
  { time: "20:00", avg_moisture: 63, avg_temperature: 26.8 },
  { time: "21:00", avg_moisture: 65, avg_temperature: 25.9 },
  { time: "22:00", avg_moisture: 67, avg_temperature: 25.2 },
  { time: "23:00", avg_moisture: 68, avg_temperature: 24.6 },
];

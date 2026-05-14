import { useState, useEffect } from "react";
import { Leaf, Wifi } from "lucide-react";

export default function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (d: Date) =>
    d.toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const formatTime = (d: Date) =>
    d.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-leaf-500 to-leaf-600 flex items-center justify-center shadow-sm">
            <Leaf className="w-5 h-5 text-white" strokeWidth={2} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-tight tracking-tight">
              AgriSense WSN
            </h1>
            <p className="text-xs text-muted leading-none">
              Smart Agriculture Dashboard
            </p>
          </div>
        </div>

        {/* Time & Status */}
        <div className="flex items-center gap-6">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-medium text-gray-700">{formatTime(time)}</p>
            <p className="text-xs text-muted">{formatDate(time)}</p>
          </div>

          <div className="flex items-center gap-2 bg-leaf-50 text-leaf-700 px-3 py-1.5 rounded-full text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-leaf-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-leaf-500"></span>
            </span>
            <Wifi className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span className="hidden sm:inline">Sistem Online</span>
          </div>
        </div>
      </div>
    </header>
  );
}

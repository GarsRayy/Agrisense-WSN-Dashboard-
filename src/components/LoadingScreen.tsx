import { useEffect, useState } from "react";

const TIPS = [
  "Menghubungkan ke jaringan sensor…",
  "Membaca data kelembaban tanah…",
  "Sinkronisasi node telemetri…",
  "Memuat peta lahan…",
  "Menyiapkan dashboard…",
];

export default function LoadingScreen({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Accelerate near the end
        const increment = prev < 60 ? 2 : prev < 85 ? 3 : 5;
        return Math.min(prev + increment, 100);
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  // Cycle through tips
  useEffect(() => {
    const tipTimer = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % TIPS.length);
    }, 800);
    return () => clearInterval(tipTimer);
  }, []);

  // Trigger fade-out when progress hits 100
  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => setFadeOut(true), 300);
      return () => clearTimeout(timeout);
    }
  }, [progress]);

  // Remove loading screen after fade-out animation
  useEffect(() => {
    if (fadeOut) {
      const timeout = setTimeout(onFinish, 600);
      return () => clearTimeout(timeout);
    }
  }, [fadeOut, onFinish]);

  return (
    <div
      className={`loading-screen ${fadeOut ? "loading-fade-out" : ""}`}
    >
      {/* Floating particles */}
      <div className="loading-particles">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={`particle particle-${i + 1}`} />
        ))}
      </div>

      {/* Center content */}
      <div className="loading-content">
        {/* Animated Logo */}
        <div className="loading-logo-wrapper">
          {/* Outer ring */}
          <svg className="loading-ring" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="#dcfce7"
              strokeWidth="3"
            />
            <circle
              className="loading-ring-progress"
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="url(#ringGradient)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 54}`}
              strokeDashoffset={`${2 * Math.PI * 54 * (1 - progress / 100)}`}
            />
            <defs>
              <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#16a34a" />
              </linearGradient>
            </defs>
          </svg>

          {/* Leaf icon */}
          <div className="loading-leaf-icon">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#22c55e"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                className="leaf-path-1"
                d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 2c1 2 2 4.5 1 8-1.5 5.5-4 7-8 10Z"
              />
              <path
                className="leaf-path-2"
                d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"
              />
            </svg>
          </div>
        </div>

        {/* Brand name */}
        <div className="loading-brand">
          <h1 className="loading-title">AgriSense</h1>
          <p className="loading-subtitle">Smart Agriculture WSN</p>
        </div>

        {/* Progress bar */}
        <div className="loading-progress-track">
          <div
            className="loading-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Status text */}
        <p className="loading-tip" key={tipIndex}>
          {TIPS[tipIndex]}
        </p>

        {/* Percentage */}
        <p className="loading-percent">{progress}%</p>
      </div>
    </div>
  );
}

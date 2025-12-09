import { useMemo } from "react";

export default function AdminPanel() {
  const chartData = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        label: `Month ${i + 1}`,
        shortLabel: `M${i + 1}`,
        value: Math.random() * 100,
      })),
    []
  );

  const metrics = useMemo(
    () => [
      {
        title: "Total Revenue",
        value: "$124,583",
        change: "+12.5%",
        positive: true,
        icon: "💰",
      },
      {
        title: "Active Users",
        value: "8,549",
        change: "+8.2%",
        positive: true,
        icon: "👥",
      },
      {
        title: "Conversion Rate",
        value: "24.8%",
        change: "+3.1%",
        positive: true,
        icon: "📈",
      },
      {
        title: "Avg. Session",
        value: "4m 32s",
        change: "-2.4%",
        positive: false,
        icon: "⏱️",
      },
    ],
    []
  );

  const maxValue = Math.max(...chartData.map((d) => d.value));

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <div>
          <h2>Admin Panel Dashboard</h2>
          <p className="admin-subtitle">
            Analytics overview • Lazy loaded component
          </p>
        </div>
        <div className="admin-badge">Loaded via React.lazy()</div>
      </div>

      {/* Metrics Grid */}
      <div className="metrics-grid">
        {metrics.map((metric, idx) => (
          <div key={idx} className="metric-card">
            <div className="metric-icon">{metric.icon}</div>
            <div className="metric-content">
              <p className="metric-title">{metric.title}</p>
              <p className="metric-value">{metric.value}</p>
              <p
                className={`metric-change ${
                  metric.positive ? "positive" : "negative"
                }`}
              >
                {metric.change} from last month
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart Section */}
      <div className="chart-section">
        <div className="chart-header">
          <h3>Performance Trend</h3>
          <p className="chart-subtitle">Monthly performance over the year</p>
        </div>
        <div className="chart-container">
          <div className="chart">
            {chartData.map((bar, idx) => (
              <div key={bar.label} className="bar-wrapper">
                <div
                  className="bar"
                  style={{
                    height: `${(bar.value / maxValue) * 100}%`,
                    animationDelay: `${idx * 0.05}s`,
                  }}
                  title={`${bar.label}: ${bar.value.toFixed(1)}%`}
                >
                  <span className="bar-value">{bar.value.toFixed(0)}%</span>
                </div>
                <span className="bar-label">{bar.shortLabel}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

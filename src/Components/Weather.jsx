import { useState, useEffect, useCallback } from "react";

const API_KEY = "6ab9cbfc9240ebf872eb4234b504470b"; // Replace with your key

const BG_THEMES = {
  Clear:        "linear-gradient(135deg, #1a3a6c 0%, #2563a8 60%, #3b82d4 100%)",
  Clouds:       "linear-gradient(135deg, #2d3748 0%, #4a5568 60%, #718096 100%)",
  Rain:         "linear-gradient(135deg, #1a202c 0%, #2d3748 60%, #374151 100%)",
  Drizzle:      "linear-gradient(135deg, #1e293b 0%, #334155 60%, #475569 100%)",
  Thunderstorm: "linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #312e81 100%)",
  Snow:         "linear-gradient(135deg, #cbd5e1 0%, #e2e8f0 60%, #f1f5f9 100%)",
  Mist:         "linear-gradient(135deg, #374151 0%, #6b7280 60%, #9ca3af 100%)",
  Haze:         "linear-gradient(135deg, #374151 0%, #6b7280 60%, #9ca3af 100%)",
  Fog:          "linear-gradient(135deg, #374151 0%, #6b7280 60%, #9ca3af 100%)",
};

const WEATHER_ICONS = {
  "01d": "☀️", "01n": "🌙",
  "02d": "⛅", "02n": "☁️",
  "03d": "☁️", "03n": "☁️",
  "04d": "☁️", "04n": "☁️",
  "09d": "🌧️", "09n": "🌧️",
  "10d": "🌦️", "10n": "🌧️",
  "11d": "⛈️", "11n": "⛈️",
  "13d": "❄️", "13n": "❄️",
  "50d": "🌫️", "50n": "🌫️",
};

const DEMO_CITIES = ["London", "New York", "Tokyo", "Dubai", "Sydney"];

const DEMO_DATA = {
  "London":   { temp: 13, feels: 10, humidity: 81, wind: 18, desc: "Overcast clouds", icon: "04d", high: 15, low: 9,  uv: 1, vis: 8,  forecast: [{day:"Mon",icon:"04d",hi:15,lo:9},{day:"Tue",icon:"10d",hi:13,lo:8},{day:"Wed",icon:"09d",hi:12,lo:7},{day:"Thu",icon:"02d",hi:14,lo:8},{day:"Fri",icon:"02d",hi:16,lo:10}] },
  "New York": { temp: 21, feels: 19, humidity: 62, wind: 14, desc: "Clear sky",       icon: "01d", high: 24, low: 16, uv: 4, vis: 16, forecast: [{day:"Mon",icon:"01d",hi:24,lo:16},{day:"Tue",icon:"02d",hi:22,lo:15},{day:"Wed",icon:"04d",hi:18,lo:13},{day:"Thu",icon:"10d",hi:16,lo:11},{day:"Fri",icon:"01d",hi:23,lo:14}] },
  "Tokyo":    { temp: 14, feels: 12, humidity: 89, wind: 9,  desc: "Light rain",      icon: "10d", high: 16, low: 10, uv: 1, vis: 5,  forecast: [{day:"Mon",icon:"10d",hi:16,lo:10},{day:"Tue",icon:"09d",hi:15,lo:10},{day:"Wed",icon:"04d",hi:17,lo:11},{day:"Thu",icon:"02d",hi:19,lo:12},{day:"Fri",icon:"01d",hi:20,lo:13}] },
  "Dubai":    { temp: 38, feels: 44, humidity: 38, wind: 22, desc: "Sunny",           icon: "01d", high: 41, low: 29, uv:10, vis: 10, forecast: [{day:"Mon",icon:"01d",hi:41,lo:29},{day:"Tue",icon:"01d",hi:40,lo:30},{day:"Wed",icon:"01d",hi:42,lo:31},{day:"Thu",icon:"01d",hi:39,lo:28},{day:"Fri",icon:"01d",hi:38,lo:28}] },
  "Sydney":   { temp: 18, feels: 16, humidity: 70, wind: 16, desc: "Partly cloudy",   icon: "02d", high: 21, low: 14, uv: 5, vis: 12, forecast: [{day:"Mon",icon:"02d",hi:21,lo:14},{day:"Tue",icon:"01d",hi:23,lo:15},{day:"Wed",icon:"02d",hi:20,lo:13},{day:"Thu",icon:"04d",hi:17,lo:12},{day:"Fri",icon:"10d",hi:16,lo:11}] },
};

const styles = {
  app: {
    minHeight: "100vh",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    transition: "background 0.6s ease",
    padding: "0",
  },
  card: {
    borderRadius: "24px",
    backdropFilter: "blur(16px)",
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.2)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
  },
  input: {
    background: "rgba(255,255,255,0.15)",
    border: "1px solid rgba(255,255,255,0.3)",
    borderRadius: "50px",
    color: "#fff",
    padding: "10px 20px",
    fontSize: "15px",
    outline: "none",
    width: "100%",
    caretColor: "#fff",
  },
  searchBtn: {
    background: "rgba(255,255,255,0.25)",
    border: "1px solid rgba(255,255,255,0.4)",
    borderRadius: "50px",
    color: "#fff",
    padding: "10px 22px",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: "15px",
    transition: "background 0.2s",
    whiteSpace: "nowrap",
  },
  chip: (active) => ({
    background: active ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.1)",
    border: `1px solid ${active ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.2)"}`,
    borderRadius: "50px",
    color: "#fff",
    padding: "5px 14px",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: active ? 600 : 400,
    transition: "all 0.2s",
  }),
  statCard: {
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.18)",
    borderRadius: "16px",
    padding: "14px 16px",
    color: "#fff",
  },
  fcCard: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "14px",
    padding: "12px 8px",
    textAlign: "center",
    color: "#fff",
    flex: 1,
  },
  label: {
    fontSize: "11px",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.6)",
    marginBottom: "4px",
  },
};

function StatCard({ icon, label, value }) {
  return (
    <div style={styles.statCard}>
      <div style={styles.label}>{icon} {label}</div>
      <div style={{ fontSize: "1.1rem", fontWeight: 500 }}>{value}</div>
    </div>
  );
}

function ForecastCard({ day, icon, hi, lo }) {
  return (
    <div style={styles.fcCard}>
      <div style={{ ...styles.label, marginBottom: "6px" }}>{day}</div>
      <div style={{ fontSize: "1.5rem" }}>{WEATHER_ICONS[icon] || "🌤️"}</div>
      <div style={{ fontSize: "0.95rem", fontWeight: 600, marginTop: "4px" }}>{hi}°</div>
      <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)" }}>{lo}°</div>
    </div>
  );
}

export default function WeatherApp() {
  const [city, setCity] = useState("New York");
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(DEMO_DATA["New York"]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [time, setTime] = useState(new Date());
  const [unit, setUnit] = useState("C");

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 10000);
    return () => clearInterval(t);
  }, []);

  const mainColor = BG_THEMES[weather.desc.split(" ").find(w => BG_THEMES[w]) || "Clear"] || BG_THEMES["Clear"];

  const convertTemp = (t) => unit === "C" ? t : Math.round(t * 9 / 5 + 32);
  const unitLabel = `°${unit}`;

  const fetchWeather = useCallback(async (name) => {
    setLoading(true);
    setError("");
    // If API key is set, fetch real data
    if (API_KEY && API_KEY !== "YOUR_OPENWEATHERMAP_API_KEY") {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(name)}&appid=${API_KEY}&units=metric`
        );
        if (!res.ok) throw new Error("City not found");
        const data = await res.json();
        setWeather({
          temp: Math.round(data.main.temp),
          feels: Math.round(data.main.feels_like),
          humidity: data.main.humidity,
          wind: Math.round(data.wind.speed * 3.6),
          desc: data.weather[0].main,
          icon: data.weather[0].icon,
          high: Math.round(data.main.temp_max),
          low: Math.round(data.main.temp_min),
          uv: "–",
          vis: Math.round((data.visibility || 10000) / 1000),
          forecast: [],
        });
        setCity(data.name);
      } catch (e) {
        setError(e.message);
      }
    } else {
      // Use demo data
      const key = Object.keys(DEMO_DATA).find(k => k.toLowerCase() === name.toLowerCase());
      if (key) {
        setWeather(DEMO_DATA[key]);
        setCity(key);
      } else {
        setError(`"${name}" not in demo data. Add your OpenWeatherMap API key for live search.`);
      }
    }
    setLoading(false);
  }, []);

  const handleSearch = () => {
    if (query.trim()) fetchWeather(query.trim());
  };

  return (
    <div style={{ ...styles.app, background: mainColor }}>
      <div className="container py-4" style={{ maxWidth: 640 }}>

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px" }}>
            {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} ·{" "}
            {time.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}
          </div>
          <button
            onClick={() => setUnit(u => u === "C" ? "F" : "C")}
            style={{ ...styles.chip(false), padding: "4px 12px", fontSize: "12px" }}
          >
            °C / °F
          </button>
        </div>

        {/* Search */}
        <div className="d-flex gap-2 mb-3">
          <input
            style={styles.input}
            placeholder="Search city..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSearch()}
          />
          <button style={styles.searchBtn} onClick={handleSearch} disabled={loading}>
            {loading ? "…" : "Search"}
          </button>
        </div>

        {/* City chips */}
        <div className="d-flex flex-wrap gap-2 mb-4">
          {DEMO_CITIES.map(c => (
            <button key={c} style={styles.chip(c === city)} onClick={() => fetchWeather(c)}>
              {c}
            </button>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="mb-3" style={{ background: "rgba(239,68,68,0.25)", border: "1px solid rgba(239,68,68,0.4)", borderRadius: 12, padding: "10px 16px", color: "#fecaca", fontSize: 14 }}>
            {error}
          </div>
        )}

        {/* Main card */}
        <div style={{ ...styles.card, padding: "28px 28px 20px", marginBottom: "16px", color: "#fff" }}>
          <div className="row align-items-center">
            <div className="col-8">
              <div style={{ fontSize: "13px", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.65)", marginBottom: "4px" }}>
                📍 {city}
              </div>
              <div style={{ fontSize: "5.5rem", fontWeight: 200, lineHeight: 1, letterSpacing: "-2px" }}>
                {convertTemp(weather.temp)}<span style={{ fontSize: "2rem", fontWeight: 300 }}>{unitLabel}</span>
              </div>
              <div style={{ fontSize: "1rem", color: "rgba(255,255,255,0.75)", marginTop: "6px", fontStyle: "italic" }}>
                {weather.desc}
              </div>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", marginTop: "4px" }}>
                Feels like {convertTemp(weather.feels)}{unitLabel} · H:{convertTemp(weather.high)}{unitLabel} L:{convertTemp(weather.low)}{unitLabel}
              </div>
            </div>
            <div className="col-4 text-end">
              <div style={{ fontSize: "5rem", lineHeight: 1 }}>{WEATHER_ICONS[weather.icon] || "🌤️"}</div>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="row g-2 mb-3">
          <div className="col-6 col-sm-3"><StatCard icon="💧" label="Humidity" value={`${weather.humidity}%`} /></div>
          <div className="col-6 col-sm-3"><StatCard icon="💨" label="Wind" value={`${weather.wind} km/h`} /></div>
          <div className="col-6 col-sm-3"><StatCard icon="👁️" label="Visibility" value={`${weather.vis} km`} /></div>
          <div className="col-6 col-sm-3"><StatCard icon="☀️" label="UV Index" value={weather.uv} /></div>
        </div>

        {/* Forecast */}
        {weather.forecast && weather.forecast.length > 0 && (
          <div style={{ ...styles.card, padding: "18px 20px", color: "#fff" }}>
            <div style={{ ...styles.label, marginBottom: "14px" }}>5-day forecast</div>
            <div className="d-flex gap-2">
              {weather.forecast.map((f, i) => (
                <ForecastCard key={i} {...f} />
              ))}
            </div>
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: "14px", fontSize: "11px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em" }}>
          ADD OPENWEATHERMAP API KEY FOR LIVE DATA
        </div>
      </div>
    </div>
  );
}

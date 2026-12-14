import { useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import useFetch from "./hooks/useFetch";
import { getRange } from "./utils/batteryHelpers";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import BatteryMeter from "./components/BatteryMeter/BatteryMeter";
import BatterySelector from "./components/BatterySelector/BatterySelector";
import RecommendationCard from "./components/RecommendationCard/RecommendationCard";
import "./App.css";

const API_URL = "http://localhost:3001";

function App() {
  const [level, setLevel] = useLocalStorage("level", 50);
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1000));

  const range = getRange(level);
  const { data: plans, loading, error } = useFetch(
    `${API_URL}/plans?range=${range.id}`
  );

  const plan = plans && plans.length > 0 ? plans[seed % plans.length] : null;

  function handleNext() {
    if (!plans || plans.length < 2) return;
    setSeed((s) => s + 1 + Math.floor(Math.random() * (plans.length - 1)));
  }
  
  const [view, setView] = useState("home");
  
  return (
    <div className="layout">
      <Header view={view} onChangeView={setView} />
      <main className="app">
        <h2>¿Cómo está tu batería social hoy?</h2>
        <BatteryMeter level={level} />
        <BatterySelector level={level} onChange={setLevel} />
        <RecommendationCard
          level={level}
          range={range}
          plan={plan}
          loading={loading}
          error={error}
          onNext={handleNext}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
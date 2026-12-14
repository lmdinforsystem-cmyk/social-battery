import { useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import useFetch from "./hooks/useFetch";
import { getRange } from "./utils/batteryHelpers";
import { getToday } from "./utils/dateHelpers";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import BatteryMeter from "./components/BatteryMeter/BatteryMeter";
import BatterySelector from "./components/BatterySelector/BatterySelector";
import RecommendationCard from "./components/RecommendationCard/RecommendationCard";
import Favorites from "./components/Favorites/Favorites";
import History from "./components/History/History";
import "./App.css";

const API_URL = "http://localhost:3001";

function App() {
  const [view, setView] = useState("home");
  const [level, setLevel] = useLocalStorage("level", 50);
  const [favorites, setFavorites] = useLocalStorage("favorites", []);
  const [history, setHistory] = useLocalStorage("history", []);
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1000));

  const range = getRange(level);
  const { data: plans, loading, error } = useFetch(
    `${API_URL}/plans?range=${range.id}`
  );

  const plan = plans && plans.length > 0 ? plans[seed % plans.length] : null;
  const isFavorite = plan ? favorites.some((f) => f.id === plan.id) : false;

  function handleLevelChange(value) {
    setLevel(value);
    const today = getToday();
    setHistory((prev) => [
      ...prev.filter((entry) => entry.date !== today),
      { date: today, level: value },
    ]);
  }

  function handleNext() {
    if (!plans || plans.length < 2) return;
    setSeed((s) => s + 1 + Math.floor(Math.random() * (plans.length - 1)));
  }

  function toggleFavorite() {
    if (!plan) return;
    setFavorites((prev) =>
      prev.some((f) => f.id === plan.id)
        ? prev.filter((f) => f.id !== plan.id)
        : [...prev, plan]
    );
  }

  function removeFavorite(id) {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  }

  function clearHistory() {
    setHistory([]);
  }

  return (
    <div className="layout">
      <Header view={view} onChangeView={setView} />
      <main className="app">
        {view === "home" && (
          <>
            <h2>¿Cómo está tu batería social hoy?</h2>
            <BatteryMeter level={level} />
            <BatterySelector level={level} onChange={handleLevelChange} />
            <RecommendationCard
              level={level}
              range={range}
              plan={plan}
              loading={loading}
              error={error}
              onNext={handleNext}
              isFavorite={isFavorite}
              onToggleFavorite={toggleFavorite}
            />
          </>
        )}

        {view === "favorites" && (
          <Favorites favorites={favorites} onRemove={removeFavorite} />
        )}

        {view === "history" && (
          <History history={history} onClear={clearHistory} />
        )}

        {view === "stats" && <p>Esta sección está en construcción.</p>}
      </main>
      <Footer />
    </div>
  );
}

export default App;
import useLocalStorage from "./hooks/useLocalStorage";
import BatterySelector from "./components/BatteryMeter/BatteryMeter.jsx";
import BatteryMeter from "./components/ BatterySelector/BatterySelector.jsx";
import "./App.css";

function App() {
  const [level, setLevel] = useLocalStorage("level", 50);

  return (
    <main className="app">
      <h1>Social Battery 🔋</h1>
      <h2>¿Cómo está tu batería social hoy?</h2>
      <BatteryMeter level={level} />
      <BatterySelector level={level} onChange={setLevel} />
    </main>
  );
}

export default App;
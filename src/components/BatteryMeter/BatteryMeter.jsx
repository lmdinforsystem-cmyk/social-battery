import { getRange } from "../../utils/batteryHelpers";
import "./BatteryMeter.css";

function BatteryMeter({ level }) {
  const range = getRange(level);

  return (
    <div className="battery-wrapper">
      <div className="battery">
        <div className="battery-body">
          <div
            className="battery-fill"
            style={{ width: `${level}%`, backgroundColor: range.color }}
          />
        </div>

        <div className="battery-tip" />
      </div>
      <p className="battery-percent">{level}%</p>
      <p className="battery-label">
        {range.emoji} {range.label}
      </p>
    </div>
  );
}

export default BatteryMeter;
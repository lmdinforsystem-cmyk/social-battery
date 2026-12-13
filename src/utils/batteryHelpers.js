export const RANGES = [
  { id: "social",   min: 80, label: "Modo social",   emoji: "🎉", color: "#7bc67e" },
  { id: "active",   min: 60, label: "Modo activo",   emoji: "🚀", color: "#b5d96b" },
  { id: "calm",     min: 40, label: "Modo tranquilo", emoji: "🧸", color: "#f6d860" },
  { id: "relax",    min: 20, label: "Modo relax",    emoji: "🛋️", color: "#f4a261" },
  { id: "airplane", min: 0,  label: "Modo avión",    emoji: "✈️", color: "#e76f6f" },
];

export function getRange(percent) {
  return RANGES.find((range) => percent >= range.min);
}    
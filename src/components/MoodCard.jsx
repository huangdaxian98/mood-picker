export default function MoodCard({ mood, isSelected, onClick }) {
  return (
    <button
      className={`mood-card ${isSelected ? "mood-card--selected" : ""}`}
      onClick={onClick}
      style={{
        "--mood-color": mood.color,
        "--mood-gradient": mood.bgGradient,
      }}
    >
      <span className="mood-emoji">{mood.emoji}</span>
      <span className="mood-label">{mood.label}</span>
      {isSelected && <span className="mood-check">✓</span>}
    </button>
  );
}

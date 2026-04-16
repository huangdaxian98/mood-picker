import { useEffect, useRef } from "react";

export default function ResultPanel({ mood, onClose }) {
  const panelRef = useRef(null);

  useEffect(() => {
    panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [mood.id]);

  return (
    <section
      ref={panelRef}
      className="result-panel"
      style={{ "--mood-gradient": mood.bgGradient, "--mood-color": mood.color }}
    >
      <button className="result-close" onClick={onClose} aria-label="关闭">
        ×
      </button>

      <div className="result-header">
        <span className="result-mood-emoji">{mood.emoji}</span>
        <div>
          <h3 className="result-title">你现在{mood.label}</h3>
          <p className="result-sub">为你推荐这些食物</p>
        </div>
      </div>

      <div className="food-list">
        {mood.foods.map((food, i) => (
          <div key={i} className="food-item">
            <span className="food-emoji">{food.emoji}</span>
            <div className="food-info">
              <strong className="food-name">{food.name}</strong>
              <span className="food-desc">{food.desc}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="quote-block">
        <div className="quote-icon">💡</div>
        <blockquote className="quote-text">{mood.quote}</blockquote>
        <cite className="quote-author">— {mood.author}</cite>
      </div>
    </section>
  );
}

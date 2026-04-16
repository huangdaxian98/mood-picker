import { useState } from "react";
import { moods } from "./data/moods";
import MoodCard from "./components/MoodCard";
import ResultPanel from "./components/ResultPanel";
import "./App.css";

export default function App() {
  const [selected, setSelected] = useState(null);

  const selectedMood = moods.find((m) => m.id === selected);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">
          <span className="title-icon">🍽️</span>
          今天吃什么？
        </h1>
        <p className="app-subtitle">告诉我你的心情，我来告诉你该吃什么</p>
      </header>

      <main className="app-main">
        <section className="mood-section">
          <h2 className="section-title">你现在感觉怎么样？</h2>
          <div className="mood-grid">
            {moods.map((mood) => (
              <MoodCard
                key={mood.id}
                mood={mood}
                isSelected={selected === mood.id}
                onClick={() => setSelected(selected === mood.id ? null : mood.id)}
              />
            ))}
          </div>
        </section>

        {selectedMood && (
          <ResultPanel mood={selectedMood} onClose={() => setSelected(null)} />
        )}
      </main>

      <footer className="app-footer">
        <p>吃好喝好，才能征服世界 🚀</p>
      </footer>
    </div>
  );
}

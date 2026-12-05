import { useState } from "react";
import "./App.css";

function App() {
  const [answer, setAnswer] = useState("");
  const [reply, setReply] = useState("");
  const [turn, setTurn] = useState(1);
  const [loading, setLoading] = useState(false);

  async function submitAnswer() {
    if (!answer.trim() || loading || turn > 3) return;

    setLoading(true);
    setReply("");

    try {
      const response = await fetch(
        "http://localhost:5050/api/tutor",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            answer,
            turn
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.reply || "Request failed");
      }

      setReply(data.reply);
      setTurn(prev => prev + 1);
      setAnswer("");

    } catch (error) {
      setReply("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>🎓 LearnMate AI</h2>
        <p className="menu-title">MENU</p>
        <div className="menu active">🏠 Dashboard</div>
        <div className="menu">📚 My Learning</div>
        <div className="menu">📊 Progress</div>
        <div className="menu">⚙️ Settings</div>

        <div className="sidebar-bottom">
          <h3>Learn smarter!</h3>
          <p>Your personal AI learning companion.</p>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h2>Welcome to LearnMate 👋</h2>
            <p>Let's learn something new today.</p>
          </div>
          <div className="avatar">S</div>
        </header>

        <section className="hero">
          <div>
            <span className="tag">YOUR AI LEARNING COMPANION</span>
            <h1>Learn by thinking,<br />not memorising.</h1>
            <p>Understand concepts with your personal AI tutor.</p>
          </div>
          <div className="hero-icon">🧠</div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span>📚</span>
            <h2>01</h2>
            <p>Active Challenge</p>
          </div>
          <div className="stat-card">
            <span>💡</span>
            <h2>03</h2>
            <p>Learning Turns</p>
          </div>
          <div className="stat-card">
            <span>🎯</span>
            <h2>AI</h2>
            <p>Smart Learning</p>
          </div>
        </section>

        <section className="challenge" id="challenge">
          <div className="section-heading">
            <div>
              <span className="tag">TODAY'S CHALLENGE</span>
              <h2>Binary Search</h2>
            </div>
            <span className="difficulty">Beginner</span>
          </div>

          <p className="question">
            Find the target element <strong>31</strong> in this sorted array.
          </p>

          <div className="array">
            {[3, 8, 12, 17, 23, 31, 38, 42, 56].map((num, i) => (
              <div className="number" key={i}>
                {num}
              </div>
            ))}
          </div>

          <div className="target">
            🎯 Target Element: <strong>31</strong>
          </div>

          <div className="tutor-box">
            <div className="tutor-avatar">🤖</div>
            <div>
              <h3>Your AI Tutor</h3>
              <p>
                Hello! Let's solve this together. First, can you
                calculate the middle index of this array?
              </p>
            </div>
          </div>

          <label>Your Answer</label>

          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Write your explanation here..."
            disabled={loading || turn > 3}
          />

          <button
            className="submit-btn"
            onClick={submitAnswer}
            disabled={loading || turn > 3 || !answer.trim()}
          >
            {loading ? "AI is thinking..." : "Submit Answer →"}
          </button>

          {reply && (
            <div className="tutor-box">
              <div className="tutor-avatar">🤖</div>
              <div>
                <h3>LearnMate AI</h3>
                <p>{reply}</p>
              </div>
            </div>
          )}

          <p>Learning turn: {Math.min(turn, 3)} / 3</p>
        </section>

        <footer>Made with ❤️ by LearnMate AI</footer>
      </main>
    </div>
  );
}

export default App;

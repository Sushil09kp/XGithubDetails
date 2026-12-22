import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const u = username.trim();
    setUser(null);
    setError("");

    if (!u) {
      setError("Please enter a GitHub username.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(u)}`
      );
      if (res.status === 404) {
        setError("User not found.");
      } else if (!res.ok) {
        setError("Something went wrong. Please try again later.");
      } else {
        setUser(await res.json());
      }
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const blogUrl =
    user?.blog && !user.blog.startsWith("http")
      ? `https://${user.blog}`
      : user?.blog;

  return (
    <main className="card">
      <h1>GitHub User Finder</h1>
      <p className="subtitle">
        Search a GitHub username to see profile details.
      </p>

      <form className="search" onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          aria-label="GitHub username"
          placeholder="e.g. torvalds, gaearon, Sushil09kp"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          Search
        </button>
      </form>

      {loading && <p className="hint">Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && !user && (
        <p className="hint">{'No user yet. Try searching for "Sushil09kp".'}</p>
      )}

      {user && (
        <section className="profile">
          <img src={user.avatar_url} alt={`${user.login} avatar`} />
          <div className="info">
            <h2>
              {user.name || user.login} <span>@{user.login}</span>
            </h2>
            <ul className="stats">
              <li><b>{user.public_repos}</b> Repos</li>
              <li><b>{user.followers}</b> Followers</li>
              <li><b>{user.following}</b> Following</li>
            </ul>
            <div className="meta">
              {user.location && <span>📍 {user.location}</span>}
              {user.company && <span>🏢 {user.company}</span>}
              {blogUrl && (
                <span>
                  🔗{" "}
                  <a href={blogUrl} target="_blank" rel="noreferrer">
                    {user.blog}
                  </a>
                </span>
              )}
              <span>
                🐙{" "}
                <a href={user.html_url} target="_blank" rel="noreferrer">
                  View on GitHub
                </a>
              </span>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default App;
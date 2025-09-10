import { useState } from "react";
import SearchBar from "./components/SearchBar";
import ResultCard from "./components/ResultCard";


const MOCK = [
  {
    id: 1,
    title: "Gemini-style Answer: What is React?",
    snippet: "React is a JavaScript library for building user interfaces maintained by Facebook/Meta.",
    url: "https://reactjs.org/"
  },
  {
    id: 2,
    title: "How to create a Vite app",
    snippet: "Vite is a fast build tool + dev server. Use `npm create vite@latest` to scaffold.",
    url: "https://vitejs.dev/"
  },
  {
    id: 3,
    title: "Designing Search UIs",
    snippet: "Tips: keep results scannable, show source links and short snippets.",
    url: "#"
  }
];

export default function App() {
  const [results, setResults] = useState(MOCK);
  const [lastQuery, setLastQuery] = useState("");

  function handleSearch(query) {
    setLastQuery(query);
    const q = query.trim().toLowerCase();
    if (!q) {
      setResults(MOCK);
      return;
    }
    const filtered = MOCK.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.snippet.toLowerCase().includes(q)
    );
    setResults(filtered.length ? filtered : [
      { id: "no", title: `No results for "${query}"`, snippet: "Try a different keyword.", url: "#" }
    ]);
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="logo">🌌 Gemini Clone</div>
        <nav className="right">Demo • Vite + React</nav>
      </header>

      <main className="container">
        <h1 className="title">Ask anything — demo Gemini clone</h1>

        <SearchBar onSearch={handleSearch} />

        <div className="results-meta">
          Showing {results.length} result(s){lastQuery ? ` for "${lastQuery}"` : ""}
        </div>

        <section className="results">
          {results.map((r) => <ResultCard key={r.id} item={r} />)}
        </section>
      </main>

      <footer className="footer">Made with ❤️ — your name</footer>
    </div>
  );
}

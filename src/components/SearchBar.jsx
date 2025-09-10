import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState("");

  function submit(e) {
    e.preventDefault();
    onSearch(q);
  }

  return (
    <form className="searchbar" onSubmit={submit}>
      <input
        className="search-input"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Type a question — e.g. 'What is vite?'"
        aria-label="Search"
      />
      <button className="search-btn" type="submit">Search</button>
    </form>
  );
}

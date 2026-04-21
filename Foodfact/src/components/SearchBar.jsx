import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (query.trim().length < 2) {
      setError("Enter at least 2 characters");
      return;
    }

    setError("");
    onSearch(query);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button>Search</button>
      {error && <p>{error}</p>}
    </form>
  );
}
import { useState, useMemo } from 'react';

function SearchMemo() {

  const [query, setQuery] = useState("");

  const items = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
    { id: 3, name: "Tablet" },
    { id: 4, name: "Camera" },
    { id: 5, name: "Headphones" }
  ];

  const filteredItems = useMemo(() => {

    console.log("Filtering...");

    return items.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );

  }, [items, query]);

  return (
    <div>

      <h1>useMemo Search</h1>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />

      <ul>
        {filteredItems.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>

    </div>
  );
}

export default SearchMemo;
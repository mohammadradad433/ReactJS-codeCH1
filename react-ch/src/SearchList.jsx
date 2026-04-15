import { useState } from 'react';

function SearchList() {

  const [search, setSearch] = useState("");

  const items = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
    { id: 3, name: "Tablet" },
    { id: 4, name: "Camera" }
  ];

  return (
    <div>

      <h1>Search Items</h1>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {items
          .filter(item =>
            item.name.toLowerCase().includes(search.toLowerCase())
          )
          .map(item => (
            <li key={item.id}>
              {item.name}
            </li>
          ))
        }
      </ul>

    </div>
  );
}

export default SearchList;
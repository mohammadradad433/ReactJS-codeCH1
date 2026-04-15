import { useState } from 'react';

function Sorting() {

  const items = [
    { id: 1, name: "Laptop", price: 800 },
    { id: 2, name: "Phone", price: 500 },
    { id: 3, name: "Tablet", price: 300 }
  ];

  const [sortOrder, setSortOrder] = useState("asc");

  const sortedItems = [...items].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.price - b.price;
    } else {
      return b.price - a.price;
    }
  });

  return (
    <div>

      <h1>Sorting by Price</h1>

      <button onClick={() => setSortOrder("asc")}>
        Asc
      </button>

      <button onClick={() => setSortOrder("desc")}>
        Desc
      </button>

      <ul>
        {sortedItems.map(item => (
          <li key={item.id}>
            {item.name} - ${item.price}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default Sorting;
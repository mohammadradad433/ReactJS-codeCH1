import { useState, useMemo } from "react";

function ListControls() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("asc");

  const items = [
    { id: 1, name: "Apple", category: "fruit", price: 5 },
    { id: 2, name: "Carrot", category: "vegetable", price: 3 },
    { id: 3, name: "Banana", category: "fruit", price: 2 },
    { id: 4, name: "Potato", category: "vegetable", price: 4 },
  ];

  const filtered = useMemo(() => {
    return items
      .filter((item) =>
        category === "all" ? true : item.category === category
      )
      .filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) =>
        sort === "asc" ? a.price - b.price : b.price - a.price
      );
  }, [search, category, sort]);

  return (
    <div>
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All</option>
        <option value="fruit">Fruit</option>
        <option value="vegetable">Vegetable</option>
      </select>

      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="asc">Price Asc</option>
        <option value="desc">Price Desc</option>
      </select>

      <ul>
        {filtered.map((item) => (
          <li key={item.id}>
            {item.name} - {item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListControls;
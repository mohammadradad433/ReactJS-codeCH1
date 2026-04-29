import React, { useState, useCallback, memo } from "react";

const ListItem = memo(function ListItem({ item, onClick }) {
  console.log("Render:", item.id);

  return (
    <li onClick={() => onClick(item.id)}>
      {item.name}
    </li>
  );
});

function MemoList() {
  const [count, setCount] = useState(0);
  const [items] = useState([
    { id: 1, name: "Item 1" },
    { id: 2, name: "Item 2" },
    { id: 3, name: "Item 3" }
  ]);

  const handleClick = useCallback((id) => {
    console.log("Clicked:", id);
  }, []);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <ul>
        {items.map((item) => (
          <ListItem
            key={item.id}
            item={item}
            onClick={handleClick}
          />
        ))}
      </ul>
    </div>
  );
}

export default MemoList;
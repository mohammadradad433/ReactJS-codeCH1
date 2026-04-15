import { useState } from 'react';

function DeleteItem() {

  const [items, setItems] = useState([
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
    { id: 3, name: "Tablet" }
  ]);

  function deleteItem(id) {
    setItems(prev =>
      prev.filter(i => i.id !== id)
    );
  }

  return (
    <div>

      <h1>Items</h1>

      <ul>
        {items.map(item => (
          <li key={item.id}>
            {item.name}

            <button onClick={() => deleteItem(item.id)}>
              Delete
            </button>

          </li>
        ))}
      </ul>

    </div>
  );
}

export default DeleteItem;
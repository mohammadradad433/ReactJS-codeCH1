import { useState } from 'react';

function AddItem() {

  const [items, setItems] = useState([]);
  const [text, setText] = useState("");

  function addItem() {
    const trimmed = text.trim();
    
    if (trimmed === "") return;
    setItems(prev => [...prev, trimmed]);
    setText("");
  }

  return (
    <div>
      <h1>My List</h1>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter item..."
      />
      <button onClick={addItem}>
        Add
      </button>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default AddItem;
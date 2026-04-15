import { useState } from 'react';

function InlineEdit() {

  const [items, setItems] = useState([
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
    { id: 3, name: "Tablet" }
  ]);

  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  function startEdit(item) {
    setEditingId(item.id);
    setEditText(item.name);
  }

  function saveEdit(id) {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, name: editText } : item
      )
    );

    setEditingId(null);
    setEditText("");
  }

  return (
    <div>

      <h1>Inline Edit List</h1>

      <ul>
        {items.map(item => (
          <li key={item.id}>

            {editingId === item.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />

                <button onClick={() => saveEdit(item.id)}>
                  Save
                </button>
              </>
            ) : (
              <>
                {item.name}

                <button onClick={() => startEdit(item)}>
                  Edit
                </button>
              </>
            )}

          </li>
        ))}
      </ul>

    </div>
  );
}

export default InlineEdit;
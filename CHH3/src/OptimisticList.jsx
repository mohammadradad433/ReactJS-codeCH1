import { useState } from "react";

let tempIdCounter = 0;

export default function OptimisticList() {
  const [items, setItems] = useState([]);

  const addItem = async (text) => {
    const tempId = "temp-" + tempIdCounter++;

    // optimistic update
    const newItem = {
      id: tempId,
      text,
      pending: true,
    };

    setItems((prev) => [...prev, newItem]);

    try {
      //  fake API
      const result = await fakeApi(text);

      // replace tempId with real id
      setItems((prev) =>
        prev.map((item) =>
          item.id === tempId
            ? { id: result.id, text: result.text, pending: false }
            : item
        )
      );
    } catch (err) {
      // rollback
      setItems((prev) => prev.filter((item) => item.id !== tempId));
    }
  };

  return (
    <div>
      <button onClick={() => addItem("New Task")}>
        Add Item
      </button>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.text}{" "}
            {item.pending && <small>(saving...)</small>}
          </li>
        ))}
      </ul>
    </div>
  );
}

// fake API
function fakeApi(text) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() > 0.3
        ? resolve({ id: Date.now(), text })
        : reject("Failed");
    }, 1000);
  });
}
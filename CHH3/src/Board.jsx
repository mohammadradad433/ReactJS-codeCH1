import { useState } from "react";

export default function Board() {
  const [board, setBoard] = useState({
    todo: ["Task 1", "Task 2", "Task 3"],
    doing: ["Task 4"],
    done: ["Task 5"],
  });

  const [dragData, setDragData] = useState(null);

  const handleDragStart = (col, index) => {
    setDragData({ fromCol: col, index });
  };

  const handleDrop = (toCol) => {
    if (!dragData) return;

    const { fromCol, index } = dragData;

    if (fromCol === toCol) return;

    const card = board[fromCol][index];

    setBoard((prev) => {
      return {
        ...prev,
        [fromCol]: prev[fromCol].filter((_, i) => i !== index),
        [toCol]: [...prev[toCol], card],
      };
    });

    setDragData(null);
  };

  return (
    <div style={{ display: "flex", gap: 20, padding: 20 }}>
      {Object.keys(board).map((col) => (
        <div
          key={col}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => handleDrop(col)}
          style={{
            width: 220,
            minHeight: 300,
            background: "#f4f4f4",
            padding: 10,
            borderRadius: 8,
          }}
        >
          <h3 style={{ textAlign: "center" }}>{col.toUpperCase()}</h3>

          {board[col].map((card, index) => (
            <div
              key={index}
              draggable
              onDragStart={() => handleDragStart(col, index)}
              style={{
                padding: 10,
                margin: "8px 0",
                background: "white",
                borderRadius: 6,
                cursor: "grab",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              }}
            >
              {card}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
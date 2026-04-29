import { useState, useRef, useEffect } from "react";

export default function VirtualizedList({ items, itemHeight = 40, height = 400 }) {
  const containerRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);

  const visibleCount = Math.ceil(height / itemHeight);

  const startIndex = Math.floor(scrollTop / itemHeight);
  const endIndex = startIndex + visibleCount;

  const visibleItems = items.slice(startIndex, endIndex);

  const totalHeight = items.length * itemHeight;

  const offsetY = startIndex * itemHeight;

  const onScroll = (e) => {
    setScrollTop(e.target.scrollTop);
  };

  return (
    <div
      ref={containerRef}
      onScroll={onScroll}
      style={{
        height,
        overflowY: "auto",
        border: "1px solid #ccc",
        position: "relative",
      }}
    >
      <div style={{ height: totalHeight, position: "relative" }}>
        
        <div
          style={{
            position: "absolute",
            top: offsetY,
            left: 0,
            right: 0,
          }}
        >
          {visibleItems.map((item, index) => (
            <div
              key={startIndex + index}
              style={{
                height: itemHeight,
                borderBottom: "1px solid #eee",
                display: "flex",
                alignItems: "center",
                paddingLeft: 10,
              }}
            >
              {item}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
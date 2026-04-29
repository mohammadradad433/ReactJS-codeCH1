import { useState, useEffect } from "react";

function DebouncedSearch() {
  const [text, setText] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      console.log("Searching:", text);
    }, 400);

    return () => clearTimeout(timer);
  }, [text]);

  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search..."
      />
    </div>
  );
}

export default DebouncedSearch;
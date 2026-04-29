import { useState, useEffect, useRef } from "react";

function KeyboardSearch() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
        setTimeout(() => inputRef.current?.focus(), 0);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div>
      {open && (
        <input
          ref={inputRef}
          placeholder="Search..."
        />
      )}
    </div>
  );
}

export default KeyboardSearch;
import useDropdown from "./useDropdown";

export default function DropdownDemo() {
  const dropdown = useDropdown([
    "Apple",
    "Banana",
    "Orange",
    "Mango",
  ]);

  return (
    <div>
      <h2>Headless Dropdown</h2>

      {/* Trigger */}
      <button onClick={dropdown.toggle}>
        {dropdown.selected || "Select Fruit"}
      </button>

      {/* Keyboard support */}
      <div tabIndex={0} onKeyDown={dropdown.onKeyDown}>
        {dropdown.isOpen && (
          <ul style={{ border: "1px solid #ccc" }}>
            {dropdown.items.map((item, index) => (
              <li
                key={item}
                onClick={() => dropdown.selectItem(item)}
                style={{
                  padding: 8,
                  background:
                    index === dropdown.highlightedIndex
                      ? "lightblue"
                      : "white",
                  cursor: "pointer",
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      <p>Selected: {dropdown.selected}</p>
    </div>
  );
}
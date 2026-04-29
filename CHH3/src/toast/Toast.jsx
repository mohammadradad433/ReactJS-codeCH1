export default function Toast({ message, type, onClose }) {
  return (
    <div
      style={{
        padding: "10px",
        margin: "5px",
        background:
          type === "error"
            ? "red"
            : type === "success"
            ? "green"
            : "gray",
        color: "white",
      }}
    >
      {message}
      <button onClick={onClose} style={{ marginLeft: 10 }}>
        X
      </button>
    </div>
  );
}
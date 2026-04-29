export default function Modal({ modalRef, close }) {
  return (
    <div
      ref={modalRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: 20,
          width: 300,
        }}
      >
        <h2>Accessible Modal</h2>

        <input placeholder="Type something..." />

        <br /><br />

        <button onClick={close}>Close</button>
      </div>
    </div>
  );
}
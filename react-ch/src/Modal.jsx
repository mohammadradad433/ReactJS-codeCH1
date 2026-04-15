import { useState } from 'react';

function Modal() {

  const [open, setOpen] = useState(false);

  return (
    <div>

      <button onClick={() => setOpen(true)}>
        Open Modal
      </button>

      {open && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setOpen(false);
            }
          }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >

          <div style={{ background: "white", padding: "20px" }}>

            <h2>Modal Title</h2>

            <p>This is modal content</p>

            <button onClick={() => setOpen(false)}>
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default Modal;
import { useState } from "react";

function Toasts() {
  const [toasts, setToasts] = useState([]);

  const addToast = () => {
    const id = crypto.randomUUID();
    const newToast = { id, message: "Hello Toast!" };

    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  return (
    <div>
      <button onClick={addToast}>Show Toast</button>

      <div>
        {toasts.map((t) => (
          <div key={t.id}>
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Toasts;
import { useState } from 'react';

function Toggle() {

  const [on, setOn] = useState(false);

  return (
    <div>
      <h1>{on ? "ON" : "OFF"}</h1>

      <button onClick={() => setOn(v => !v)}>
        Toggle
      </button>
    </div>
  );
}

export default Toggle;
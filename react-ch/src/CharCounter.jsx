import { useState } from 'react';

function CharCounter() {

  const [text, setText] = useState("");

  return (
    <div>

      <h1>Character Counter</h1>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />

      <p>
        Count: {text.length}
      </p>

    </div>
  );
}

export default CharCounter;
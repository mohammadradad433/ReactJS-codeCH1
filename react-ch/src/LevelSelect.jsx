import { useState } from 'react';

function LevelSelect() {

  const [level, setLevel] = useState("Beginner");

  return (
    <div>

      <h1>Selected Level: {level}</h1>

      <select
        value={level}
        onChange={(e) => setLevel(e.target.value)}
      >
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>

    </div>
  );
}

export default LevelSelect;
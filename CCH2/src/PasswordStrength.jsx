import { useState } from "react";

function PasswordStrength() {
  const [password, setPassword] = useState("");

  const getScore = (pwd) => {
    let score = 0;
    if (pwd.length >= 6) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    return score;
  };

  const score = getScore(password);

  const strength =
    score === 1
      ? "Weak"
      : score === 2
      ? "Medium"
      : score === 3
      ? "Strong"
      : "";

  return (
    <div>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter password"
      />

      <h3>{strength}</h3>
    </div>
  );
}

export default PasswordStrength;
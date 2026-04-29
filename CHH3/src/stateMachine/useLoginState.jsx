import { useState } from "react";

export default function useLoginState() {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  const login = async () => {
    setStatus("loading");
    setError("");

    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          Math.random() > 0.5
            ? resolve()
            : reject("Wrong email or password");
        }, 1500);
      });

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err);
    }
  };

  const reset = () => {
    setStatus("idle");
    setError("");
  };

  return {
    status,
    error,
    login,
    reset,
  };
}
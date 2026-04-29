import { useState, useEffect, useRef } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const countRef = useRef(count);

  // always take the last value
  useEffect(() => {
    countRef.current = count;
  }, [count]);

  useEffect(() => {
    const id = setInterval(() => {
      setCount(countRef.current + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return <h2>Count: {count}</h2>;
}
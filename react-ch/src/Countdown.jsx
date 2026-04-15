import { useEffect, useState } from 'react';

function Countdown() {

  const [count, setCount] = useState(10);

  useEffect(() => {

    const id = setInterval(() => {
      setCount(prev => {
        if (prev <= 1) {
          clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);

  }, []);

  return (
    <div>
      <h1>{count}</h1>
    </div>
  );
}

export default Countdown;
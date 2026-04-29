import { useEffect, useRef, useState } from "react";

export default function useMockSocket() {
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState("connecting");

  const socketRef = useRef(null);

  useEffect(() => {
    // fake connection
    const socket = {
      send: (msg) => {
        setTimeout(() => {
          setMessages((prev) => [...prev, { from: "me", text: msg }]);
        }, 300);
      },
      close: () => setStatus("disconnected"),
    };

    socketRef.current = socket;

    setTimeout(() => setStatus("connected"), 500);

    return () => socket.close();
  }, []);

  const sendMessage = (msg) => {
    socketRef.current?.send(msg);
  };

  return { messages, status, sendMessage };
}
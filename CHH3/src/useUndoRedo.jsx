import { useState, useEffect } from "react";

export default function useUndoRedo(initialState) {
  const [past, setPast] = useState([]);
  const [present, setPresent] = useState(initialState);
  const [future, setFuture] = useState([]);

  const setState = (newState) => {
    setPast((p) => [...p, present]);
    setPresent(newState);
    setFuture([]);
  };

  const undo = () => {
    if (past.length === 0) return;

    const previous = past[past.length - 1];

    setPast((p) => p.slice(0, -1));
    setFuture((f) => [present, ...f]);
    setPresent(previous);
  };

  const redo = () => {
    if (future.length === 0) return;

    const next = future[0];

    setPast((p) => [...p, present]);
    setFuture((f) => f.slice(1));
    setPresent(next);
  };

  useEffect(() => {
    const handle = (e) => {
      if (e.ctrlKey && e.key === "z") undo();
      if (e.ctrlKey && e.key === "y") redo();
    };

    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [past, present, future]);

  return {
    state: present,
    setState,
    undo,
    redo,
  };
}
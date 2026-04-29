import { useEffect, useRef } from "react";

export default function useEventListener(target, event, handler) {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    let element = null;

    if (target?.current) {
      element = target.current; // ref
    } else if (target && target.addEventListener) {
      element = target; // window or DOM
    }

    if (!element) return;

    const listener = (e) => handlerRef.current(e);

    element.addEventListener(event, listener);

    return () => {
      element.removeEventListener(event, listener);
    };
  }, [target, event]);
}
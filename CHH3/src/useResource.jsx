import { useEffect, useState } from "react";

export default function useResource(resource, key) {
  const [state, setState] = useState({
    status: "loading",
    data: null,
    error: null,
  });

  useEffect(() => {
    try {
      const data = resource.read(key);
      setState({ status: "ready", data, error: null });
    } catch (promiseOrError) {
      if (promiseOrError instanceof Promise) {
        setState({ status: "loading" });

        promiseOrError
          .then(() => {
            const data = resource.read(key);
            setState({ status: "ready", data });
          })
          .catch((error) => {
            setState({ status: "error", error });
          });
      } else {
        setState({ status: "error", error: promiseOrError });
      }
      console.log("useResource called");
    }
  }, [key]);

  return state;
}
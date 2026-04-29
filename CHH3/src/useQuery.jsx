import { useEffect, useState } from "react";

const cache = new Map();

export function useQuery(key, fetcher, options = {}) {
  const { staleTime = 5000 } = options;

  const [state, setState] = useState(() => {
    const cached = cache.get(key);

    if (cached) {
      return {
        data: cached.data,
        status: "success",
        isStale: Date.now() - cached.timestamp > staleTime,
      };
    }

    return {
      data: null,
      status: "loading",
      isStale: true,
    };
  });

  useEffect(() => {
    let cached = cache.get(key);

    const notify = (newData) => {
      setState({
        data: newData,
        status: "success",
        isStale: false,
      });
    };

    // subscribe
    if (cached?.subscribers) {
      cached.subscribers.add(notify);
    }

    if (cached && Date.now() - cached.timestamp < staleTime) {
      setState({
        data: cached.data,
        status: "success",
        isStale: false,
      });
      return;
    }

    const fetchData = async () => {
      setState((s) => ({ ...s, status: "loading" }));

      try {
        const data = await fetcher();

        cache.set(key, {
          data,
          timestamp: Date.now(),
          subscribers: cached?.subscribers || new Set(),
        });

        cache.get(key).subscribers.forEach((fn) => fn(data));

        setState({
          data,
          status: "success",
          isStale: false,
        });
      } catch (err) {
        setState({
          data: null,
          status: "error",
          isStale: false,
        });
      }
    };

    if (!cached || Date.now() - cached.timestamp > staleTime) {
      fetchData();
    }

    return () => {
      cache.get(key)?.subscribers?.delete(notify);
    };
  }, [key]);

  return state;
}
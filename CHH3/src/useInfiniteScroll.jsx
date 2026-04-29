import { useEffect, useRef, useState, useCallback } from "react";
import {fakeFetch} from "./fakeFetch";

export default function useInfiniteScroll() {
  const [items, setItems] = useState([]);
  const [cursor, setCursor] = useState(0);
  const [isFetching, setIsFetching] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef(null);

  const loadMore = useCallback(async () => {
    if (isFetching || !hasMore) return;

    setIsFetching(true);

    const res = await fakeFetch(cursor);

    setItems((prev) => [...prev, ...res.items]);
    setCursor(res.nextCursor);
    setHasMore(res.hasMore);

    setIsFetching(false);
  }, [cursor, isFetching, hasMore]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        loadMore();
      }
    });

    const el = loaderRef.current;
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, [loadMore]);

  return { items, loaderRef, isFetching, hasMore };
}
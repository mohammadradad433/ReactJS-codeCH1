import useInfiniteScroll from "./useInfiniteScroll";

export default function InfiniteList() {
  const { items, loaderRef, isFetching, hasMore } =
    useInfiniteScroll();

  return (
    <div>
      <h2>Infinite Scroll</h2>

      {items.map((item, i) => (
        <div
          key={i}
          style={{
            padding: 10,
            borderBottom: "1px solid #ddd",
          }}
        >
          {item}
        </div>
      ))}

      {/* trigger loading */}
      <div ref={loaderRef} style={{ height: 50 }} />

      {isFetching && <p>Loading...</p>}
      {!hasMore && <p>No more data</p>}
    </div>
  );
}
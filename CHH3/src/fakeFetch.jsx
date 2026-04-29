export const fakeFetch = (cursor = 0) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const limit = 10;

      const newItems = Array.from(
        { length: limit },
        (_, i) => `Item ${cursor + i + 1}`
      );

      resolve({
        items: newItems,
        nextCursor: cursor + limit,
        hasMore: cursor + limit < 50,
      });
    }, 800);
  });
};
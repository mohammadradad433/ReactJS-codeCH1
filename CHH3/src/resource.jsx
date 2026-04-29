const cache = new Map();

export function createResource(asyncFn) {
  return {
    read(key) {
      if (!cache.has(key)) {
        const promise = asyncFn(key)
          .then((data) => {
            cache.set(key, { status: "ready", data });
          })
          .catch((error) => {
            cache.set(key, { status: "error", error });
          });

        cache.set(key, { status: "loading", promise });
      }

      const entry = cache.get(key);

      if (entry.status === "loading") {
        throw entry.promise;//suspense
      }

      if (entry.status === "error") {
        throw entry.error;
      }
      console.log("FETCH USER HIT");
      return entry.data;
    },
  };
}
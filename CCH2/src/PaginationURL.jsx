import { useEffect, useState } from "react";

function PaginationURL() {
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const p = parseInt(params.get("page")) || 1;
    setPage(p);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set("page", page);
    window.history.pushState({}, "", `?${params.toString()}`);
  }, [page]);

  return (
    <div>
      <h2>Page: {page}</h2>

      <button onClick={() => setPage((p) => p - 1)} disabled={page === 1}>
        Prev
      </button>

      <button onClick={() => setPage((p) => p + 1)}>
        Next
      </button>
    </div>
  );
}

export default PaginationURL;
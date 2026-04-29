import { useState, useEffect } from "react";

function Skeleton() {
  return (
    <div>
      <div style={{ height: 20, background: "#ccc", marginBottom: 10 }}></div>
      <div style={{ height: 20, background: "#ccc", marginBottom: 10 }}></div>
      <div style={{ height: 20, background: "#ccc", marginBottom: 10 }}></div>
    </div>
  );
}

function Content({ data }) {
  return (
    <ul>
      {data.map((item) => (
        <li key={item.id}>{item.title}</li>
      ))}
    </ul>
  );
}

function SkeletonLoader() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setData([
        { id: 1, title: "Item 1" },
        { id: 2, title: "Item 2" },
        { id: 3, title: "Item 3" }
      ]);
      setLoading(false);
    }, 2000);
  }, []);

  return (
    <div>
      {loading ? <Skeleton /> : <Content data={data} />}
    </div>
  );
}

export default SkeletonLoader;
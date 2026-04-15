import { useEffect, useState } from 'react';

function Posts() {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/posts?_limit=10")
      .then(res => {
        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }
        return res.json();
      })
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });

  }, []);

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;

  return (
    <div>

      <h1>Posts</h1>

      <ul>
        {data.map(post => (
          <li key={post.id}>
            {post.title}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default Posts;
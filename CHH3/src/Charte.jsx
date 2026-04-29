export default function Charte({ data }) {
  console.log("Chart rendered");

  return (
    <div>
      {data.map((d, i) => (
        <div key={i}>Value: {d}</div>
      ))}
    </div>
  );
}
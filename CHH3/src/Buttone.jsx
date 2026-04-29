export default function Button({ onClick, label }) {
  console.log("Button rendered");

  return <button onClick={onClick}>{label}</button>;
}
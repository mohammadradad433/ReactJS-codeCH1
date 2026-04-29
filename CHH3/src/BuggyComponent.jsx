export default function BuggyComponent() {
  throw new Error("I crashed");

  return <h1>Safe Component</h1>;
}
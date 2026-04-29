export default function LoginUI({ status, error, onLogin, onReset }) {
  switch (status) {
    case "idle":
      return (
        <div>
          <h3>Login Page</h3>
          <button onClick={onLogin}>Login</button>
        </div>
      );

    case "loading":
      return <p>Loading...</p>;

    case "success":
      return (
        <div>
          <h2>Welcome</h2>
          <button onClick={onReset}>Logout</button>
        </div>
      );

    case "error":
      return (
        <div>
          <p style={{ color: "red" }}>{error}</p>
          <button onClick={onLogin}>Try Again</button>
        </div>
      );

    default:
      return null;
  }
}
import { useState, useEffect } from "react";

function UserData() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [userId]); // only dependency

  return (
    <div>
      <button onClick={() => setUserId((prev) => prev + 1)}>
        Next User
      </button>

      {user && (
        <div>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      )}
    </div>
  );
}

export default UserData;
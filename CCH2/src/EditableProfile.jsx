import { useState } from "react";

function EditableProfile() {
  const [profile, setProfile] = useState({
    name: "Mohammad",
    email: "mohammad@mail.com"
  });

  const [edit, setEdit] = useState(profile);

  const fakeRequest = (data) =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        Math.random() > 0.3 ? resolve(data) : reject();
      }, 1000);
    });

  const handleSave = async () => {
    const prev = profile; // backup

    setProfile(edit); // optimistic update

    try {
      await fakeRequest(edit);
    } catch {
      setProfile(prev); // rollback on failure
    }
  };

  return (
    <div>
      <input
        value={edit.name}
        onChange={(e) =>
          setEdit({ ...edit, name: e.target.value })
        }
      />

      <input
        value={edit.email}
        onChange={(e) =>
          setEdit({ ...edit, email: e.target.value })
        }
      />

      <button onClick={handleSave}>Save</button>

      <h3>{profile.name}</h3>
      <p>{profile.email}</p>
    </div>
  );
}

export default EditableProfile;
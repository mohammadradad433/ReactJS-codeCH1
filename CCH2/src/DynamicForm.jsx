import { useState } from "react";

function DynamicForm() {
  const [skills, setSkills] = useState([
    { id: crypto.randomUUID(), value: "" }
  ]);

  const addSkill = () => {
    setSkills([
      ...skills,
      { id: crypto.randomUUID(), value: "" }
    ]);
  };

  const removeSkill = (id) => {
    setSkills(skills.filter((s) => s.id !== id));
  };

  const handleChange = (id, value) => {
    setSkills(
      skills.map((s) =>
        s.id === id ? { ...s, value } : s
      )
    );
  };

  return (
    <div>
      <h2>Skills</h2>

      {skills.map((skill) => (
        <div key={skill.id}>
          <input
            value={skill.value}
            onChange={(e) =>
              handleChange(skill.id, e.target.value)
            }
          />

          <button onClick={() => removeSkill(skill.id)}>
            Delete
          </button>
        </div>
      ))}

      <button onClick={addSkill}>Add Skill</button>
    </div>
  );
}

export default DynamicForm;
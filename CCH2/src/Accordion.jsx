import { useState } from "react";

function Accordion() {
  const [openId, setOpenId] = useState(null);

  const data = [
    { id: 1, q: "What is React?", a: "Library for UI" },
    { id: 2, q: "What is state?", a: "Data inside component" },
    { id: 3, q: "What is props?", a: "Data passed to component" }
  ];

  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>
          <h3
            onClick={() =>
              setOpenId(openId === item.id ? null : item.id)
            }
          >
            {item.q}
          </h3>

          {openId === item.id && <p>{item.a}</p>}
        </div>
      ))}
    </div>
  );
}

export default Accordion;
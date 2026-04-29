import React from "react";

function Chart({ data }) {
  console.log("Chart rendered");

  return (
    <div>
      {data.map((d, i) => (
        <div key={i}>{d}</div>
      ))}
    </div>
  );
}

export default React.memo(Chart);
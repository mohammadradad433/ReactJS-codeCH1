import React from "react";

function Button({ onClick, label }) {
  console.log("Button rendered");

  return <button onClick={onClick}>{label}</button>;
}

export default React.memo(Button);
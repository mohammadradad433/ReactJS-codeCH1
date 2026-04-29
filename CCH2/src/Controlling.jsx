import { useState ,useRef } from "react";
function Controlling(){
    
 const [controlledValue, setControlledValue] = useState("");
  const uncontrolledRef = useRef();

  const handleClick = () => {
    console.log("Controlled:", controlledValue);
    console.log("Uncontrolled:", uncontrolledRef.current.value);
  };

  return (
    <div>

      <h3>Controlled Input</h3>
      <input
        type="text"
        value={controlledValue}
        onChange={(e) => setControlledValue(e.target.value)}
      />

      <h3>Uncontrolled Input</h3>
      <input
        type="text"
        ref={uncontrolledRef}
      />

      <br /><br />
      <button onClick={handleClick}>
        Read Values
      </button>

    </div>
  );
}
export default Controlling;
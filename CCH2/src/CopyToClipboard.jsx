import { useState } from "react";

function CopyToClipboard() {
  const [copied, setCopied] = useState(false);
  const text = "Hello World";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1000);
  };

  return (
    <div>
      <p>{text}</p>
      <button onClick={handleCopy}>
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}

export default CopyToClipboard;
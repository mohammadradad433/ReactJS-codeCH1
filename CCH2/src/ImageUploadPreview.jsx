import { useState } from "react";

function ImageUploadPreview() {
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];

    if (file && file.type.startsWith("image/")) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleChange} />

      {image && (
        <img
          src={image}
          alt="preview"
          style={{ width: 200, marginTop: 10 }}
        />
      )}
    </div>
  );
}

export default ImageUploadPreview;
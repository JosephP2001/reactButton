import { useState } from "react";
import Gallery from "./Gallery.jsx";

export default function App() {
  const [enabled, setEnabled] = useState(true);

  const handleGallery = (value) => {
    console.log(value);
  };

  const disableGallery = () => {
    setEnabled(!enabled);
  };

  return (
    <>
      <button onClick={disableGallery}>Disable Gallery</button>

      <Gallery 
        enable={enabled} 
        name={"pinture1"} 
        sendMethod={handleGallery} 
      />
    </>
  );
}

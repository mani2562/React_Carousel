import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const images = [
    "https://picsum.photos/id/1015/800/400",
    "https://picsum.photos/id/1016/800/400",
    "https://picsum.photos/id/1018/800/400",
    "https://picsum.photos/id/1020/800/400",
    "https://picsum.photos/id/1024/800/400"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel">
      <h2>Image Carousel</h2>

      <div className="image-container">
        <img
          src={images[currentIndex]}
          alt="Carousel"
        />
      </div>

      <div className="controls">
        <button onClick={prevImage}>Previous</button>

        <span>
          {currentIndex + 1} / {images.length}
        </span>

        <button onClick={nextImage}>Next</button>
      </div>
    </div>
  );
}

export default App;
import { useState, useEffect } from 'react'

function ImageSlider({ images, className = "" }) {
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [images.length])

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img 
        src={images[currentImage]} 
        alt="Product" 
        className="w-full h-full object-contain bg-gray-50 transition-opacity duration-500"
      />
    </div>
  )
}

export default ImageSlider
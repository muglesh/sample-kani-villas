import ImageSlider from './ImageSlider'

function HeroBanner() {
  const images = [
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&q=80',
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop&q=80',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop&q=80'
  ]

  return (
    <div className="flex flex-col md:flex-row items-center bg-white rounded-lg shadow-lg overflow-hidden mb-8 min-h-96">
      <div className="md:w-3/5 p-8 flex items-center justify-center">
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Kani Villas</h1>
          <p className="text-lg md:text-xl text-gray-600 mb-4">Premium Aluminium Kitchenware</p>
          <p className="text-base text-gray-500">Durable, lightweight, and perfect for every kitchen</p>
        </div>
      </div>
      <div className="md:w-2/5 h-64 md:h-96">
        <ImageSlider images={images} className="h-full" />
      </div>
    </div>
  )
}

export default HeroBanner
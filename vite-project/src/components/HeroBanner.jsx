import ImageSlider from './ImageSlider'

function HeroBanner() {
  const images = [
    'https://picsum.photos/600/400?random=1',
    'https://picsum.photos/600/400?random=2',
    'https://picsum.photos/600/400?random=3'
  ]

  return (
    <div className="flex flex-col md:flex-row items-center bg-white rounded-lg shadow-lg overflow-hidden mb-8 min-h-96">
      <div className="md:w-3/5 p-8 flex items-center justify-center">
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Welcome to Kani Villas</h1>
          <p className="text-lg md:text-xl text-gray-600">Your perfect getaway destination</p>
        </div>
      </div>
      <div className="md:w-2/5 h-64 md:h-96">
        <ImageSlider images={images} className="h-full" />
      </div>
    </div>
  )
}

export default HeroBanner
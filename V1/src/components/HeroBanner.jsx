import ImageSlider from './ImageSlider'
import { products } from '../data/products'

function HeroBanner() {
  const images = products.slice(0, 3).map(product => product.image)

  const scrollToProducts = () => {
    document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="flex flex-col md:flex-row items-center bg-white rounded-lg shadow-lg overflow-hidden mb-8 min-h-96">
      <div className="md:w-3/5 p-8 flex items-center justify-center">
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Aadhi Aluminium</h1>
          <p className="text-lg md:text-xl text-gray-600 mb-4">Premium Aluminium Kitchenware</p>
          <p className="text-base text-gray-500 mb-6">Durable, lightweight, and perfect for every kitchen</p>
          <button 
            onClick={scrollToProducts}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            View Products
          </button>
        </div>
      </div>
      <div className="md:w-2/5 h-64 md:h-96">
        <ImageSlider images={images} className="h-full" />
      </div>
    </div>
  )
}

export default HeroBanner
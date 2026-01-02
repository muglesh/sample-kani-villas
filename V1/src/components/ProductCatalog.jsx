import { Link } from 'react-router-dom'
import { products } from '../data/products'

function ProductCatalog() {
  return (
    <div id="products-section" className="py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Products</h2>
        <p className="text-gray-600">Premium aluminium kitchenware for your home</p>
        <div className="mt-4 text-sm text-gray-500">
          Showing {products.length} products
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <Link key={product.id} to={`/product/${product.id}`} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-36 object-contain bg-gray-50"
            />
            <div className="p-3">
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{product.name}</h3>
              <p className="text-lg font-bold text-blue-600">{product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default ProductCatalog
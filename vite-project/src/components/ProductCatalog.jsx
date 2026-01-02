import { Link } from 'react-router-dom'

function ProductCatalog() {
  const products = [
    {
      id: 1,
      name: "Aluminium Pressure Cooker",
      price: "₹3,499",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop&q=80"
    },
    {
      id: 2,
      name: "Non-Stick Frying Pan",
      price: "₹2,299",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&h=300&fit=crop&q=80"
    },
    {
      id: 3,
      name: "Aluminium Cookware Set",
      price: "₹6,899",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=300&fit=crop&q=80"
    },
    {
      id: 4,
      name: "Sauce Pan",
      price: "₹1,899",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop&q=80"
    },
    {
      id: 5,
      name: "Stock Pot",
      price: "₹3,099",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&h=300&fit=crop&q=80"
    },
    {
      id: 6,
      name: "Wok Pan",
      price: "₹2,699",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=300&fit=crop&q=80"
    }
  ]

  return (
    <div className="py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Products</h2>
        <p className="text-gray-600">Premium aluminium kitchenware for your home</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <Link key={product.id} to={`/product/${product.id}`} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-32 object-cover"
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
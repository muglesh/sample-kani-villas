import { useParams, Link } from 'react-router-dom'

function ProductDetails() {
  const { id } = useParams()
  
  const products = {
    1: {
      name: "Aluminium Pressure Cooker",
      price: "₹3,499",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&q=80",
      description: "High-quality aluminium pressure cooker perfect for fast and efficient cooking. Durable construction with safety features.",
      features: ["5L capacity", "Safety valve", "Aluminium body", "Easy to clean"]
    },
    2: {
      name: "Non-Stick Frying Pan",
      price: "₹2,299",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop&q=80",
      description: "Premium non-stick frying pan with aluminium base for even heat distribution.",
      features: ["Non-stick coating", "Heat resistant handle", "24cm diameter", "Dishwasher safe"]
    },
    3: {
      name: "Aluminium Cookware Set",
      price: "₹6,899",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop&q=80",
      description: "Complete cookware set for all your kitchen needs. Includes multiple pots and pans.",
      features: ["7-piece set", "Various sizes", "Lightweight", "Professional grade"]
    },
    4: {
      name: "Sauce Pan",
      price: "₹1,899",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&q=80",
      description: "Perfect sauce pan for making gravies and sauces with precision.",
      features: ["2L capacity", "Long handle", "Pour spout", "Scratch resistant"]
    },
    5: {
      name: "Stock Pot",
      price: "₹3,099",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop&q=80",
      description: "Large capacity stock pot ideal for cooking for families and making broths.",
      features: ["8L capacity", "Heavy bottom", "Tight-fitting lid", "Commercial quality"]
    },
    6: {
      name: "Wok Pan",
      price: "₹2,699",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop&q=80",
      description: "Traditional wok pan perfect for stir-frying and Asian cooking.",
      features: ["30cm diameter", "High sides", "Carbon steel", "Heat retention"]
    }
  }

  const product = products[id]

  if (!product) {
    return <div className="text-center py-12">Product not found</div>
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <Link to="/" className="inline-flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 mb-6 font-bold text-lg">
        ← Back
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-96 object-cover rounded-lg"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
          <p className="text-2xl font-bold text-blue-600 mb-6">{product.price}</p>
          <p className="text-gray-600 mb-6">{product.description}</p>
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Features:</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              {product.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
          <Link to="/contact" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block">
            Contact for Purchase
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
export const products = [
  {
    id: 1,
    name: "Handi Kalam",
    price: "₹3,499",
    image: "/images/Handi Kalam.png",
    description: "Traditional handi kalam perfect for authentic cooking. Durable construction with excellent heat retention.",
    features: ["Traditional design", "Aluminium body", "Easy to clean", "Heat resistant handles"],
    availableSizes: ["3L", "5L", "7L", "10L"],
    category: "Traditional Cookware"
  },
  {
    id: 2,
    name: "Parippu Chatti",
    price: "₹2,299",
    image: "/images/Parippu chatti.png",
    description: "Specialized parippu chatti for cooking dal and lentils to perfection.",
    features: ["Deep design", "Heat resistant handle", "Dishwasher safe", "Scratch resistant"],
    availableSizes: ["1L", "2L", "3L", "4L"],
    category: "Cooking Pots"
  },
  {
    id: 3,
    name: "Vaikom Kalam",
    price: "₹6,899",
    image: "/images/Vaikom Kalam.png",
    description: "Premium Vaikom kalam for traditional Kerala cooking. Excellent for rice and curries.",
    features: ["Traditional Kerala design", "Various sizes", "Lightweight", "Professional grade"],
    availableSizes: ["Small", "Medium", "Large", "Extra Large"],
    category: "Traditional Cookware"
  },
  {
    id: 4,
    name: "Sauce Pan",
    price: "₹1,899",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&q=80",
    description: "Perfect sauce pan for making gravies and sauces with precision.",
    features: ["Long handle", "Pour spout", "Scratch resistant", "Even heat distribution"],
    availableSizes: ["1L", "2L", "3L", "4L"],
    category: "Sauce Pans"
  },
  {
    id: 5,
    name: "Stock Pot",
    price: "₹3,099",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop&q=80",
    description: "Large capacity stock pot ideal for cooking for families and making broths.",
    features: ["Heavy bottom", "Tight-fitting lid", "Commercial quality", "Durable construction"],
    availableSizes: ["5L", "8L", "12L", "15L"],
    category: "Stock Pots"
  },
  {
    id: 6,
    name: "Wok Pan",
    price: "₹2,699",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop&q=80",
    description: "Traditional wok pan perfect for stir-frying and Asian cooking.",
    features: ["High sides", "Carbon steel", "Heat retention", "Traditional design"],
    availableSizes: ["28cm", "30cm", "32cm", "36cm"],
    category: "Wok Pans"
  },
  {
    id: 7,
    name: "Kadai",
    price: "₹2,199",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&q=80",
    description: "Traditional Indian kadai for deep frying and curry preparation.",
    features: ["Deep bowl shape", "Sturdy handles", "High heat capacity", "Traditional design"],
    availableSizes: ["Small (20cm)", "Medium (24cm)", "Large (28cm)", "Extra Large (32cm)"],
    category: "Kadai"
  },
  {
    id: 8,
    name: "Tawa",
    price: "₹1,599",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop&q=80",
    description: "Flat griddle pan perfect for making rotis, dosas, and pancakes.",
    features: ["Flat surface", "Even heating", "Non-stick coating", "Easy to clean"],
    availableSizes: ["25cm", "28cm", "30cm", "32cm"],
    category: "Tawa"
  },
  {
    id: 9,
    name: "Idli Maker",
    price: "₹1,799",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop&q=80",
    description: "Multi-tier idli maker for steaming perfect South Indian idlis.",
    features: ["Multiple tiers", "Steam holes", "Food grade aluminium", "Easy stacking"],
    availableSizes: ["2 Tier", "3 Tier", "4 Tier", "5 Tier"],
    category: "Steamers"
  },
  {
    id: 10,
    name: "Rice Cooker Pot",
    price: "₹2,499",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&q=80",
    description: "Heavy-bottom aluminium pot designed for perfect rice cooking.",
    features: ["Heavy bottom", "Tight lid", "Heat distribution", "Durable construction"],
    availableSizes: ["1kg", "2kg", "3kg", "5kg"],
    category: "Rice Cookers"
  },
  {
    id: 11,
    name: "Biryani Pot",
    price: "₹3,299",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop&q=80",
    description: "Special wide-bottom pot designed for cooking authentic biryani.",
    features: ["Wide bottom", "Deep sides", "Heavy construction", "Perfect for layering"],
    availableSizes: ["2kg", "3kg", "5kg", "7kg"],
    category: "Biryani Pots"
  },
  {
    id: 12,
    name: "Milk Pan",
    price: "₹1,299",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop&q=80",
    description: "Small saucepan perfect for boiling milk and making small quantities.",
    features: ["Pour spout", "Long handle", "Non-stick interior", "Easy to clean"],
    availableSizes: ["500ml", "750ml", "1L", "1.5L"],
    category: "Milk Pans"
  }
]

export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id))
}

export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category)
}

export const getAllCategories = () => {
  return [...new Set(products.map(product => product.category))]
}
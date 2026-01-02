function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Aadhi Aluminium</h3>
            <p className="text-gray-300">Premium Aluminium Kitchenware</p>
          </div>
          <div>
            <h4 className="text-md font-semibold mb-3">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <p>📧 info@aadhialuminium.com</p>
              <p>📱 +91 98765 43210</p>
              <p>📍 Muvattupuzha, Kerala</p>
            </div>
          </div>
          <div>
            <h4 className="text-md font-semibold mb-3">Business Hours</h4>
            <div className="space-y-2 text-gray-300">
              <p>Mon - Sat: 9:00 AM - 7:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-6 pt-6 text-center text-gray-400">
          <p>&copy; 2024 Aadhi Aluminium. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
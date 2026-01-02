function Contact() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Get in Touch</h3>
            <p className="text-gray-600 mb-4">Contact us for orders, inquiries, and product information.</p>
          </div>
          <div className="space-y-4">
            <div>
              <p className="font-semibold text-gray-900">📧 Email:</p>
              <p className="text-gray-600">info@aadhialuminium.com</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900">📱 Phone:</p>
              <p className="text-gray-600">+91 98765 43210</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900">📍 Location:</p>
              <p className="text-gray-600">Muvattupuzha, Kerala, India</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900">🕒 Business Hours:</p>
              <p className="text-gray-600">Mon - Sat: 9:00 AM - 7:00 PM</p>
              <p className="text-gray-600">Sunday: Closed</p>
            </div>
          </div>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Send us a Message</h3>
          <form className="space-y-4">
            <input 
              type="text" 
              placeholder="Your Name" 
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input 
              type="email" 
              placeholder="Your Email" 
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea 
              placeholder="Your Message" 
              rows="4"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
            <button 
              type="submit" 
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
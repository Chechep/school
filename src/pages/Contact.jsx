export default function Contact() {
  return (
    <div className="bg-gray-50 py-16 px-6">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-bold text-green-700 mb-6">
          Get in Touch
        </h1>
        <p className="text-gray-700 max-w-2xl mx-auto mb-10">
          Have questions or need more information? Reach out to us — our team
          will be happy to assist you.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto text-left">
          {/* Contact Info */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-green-700 mb-4">
              Contact Information
            </h2>
            <p className="text-gray-600 mb-3">
              📍 <strong>Address:</strong> Moiben, Kenya
            </p>
            <p className="text-gray-600 mb-3">
              📞 <strong>Phone:</strong> +254 712 345 678
            </p>
            <p className="text-gray-600 mb-3">
              ✉️ <strong>Email:</strong> info@lightjunioracademy.ac.ke
            </p>
            <p className="text-gray-600 mb-8">
              🕒 <strong>Office Hours:</strong> Mon–Fri: 8:00 AM – 4:00 PM
            </p>

            {/* Google Map Embed */}
            <div className="rounded-lg overflow-hidden shadow-sm border border-gray-200">
              <iframe
                title="School Location"
                src="https://www.google.com/maps?q=Moiben,+Kenya&output=embed"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <form
            className="bg-white p-8 rounded-xl shadow-md"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you! Your message has been received.");
            }}
          >
            <h2 className="text-2xl font-semibold text-green-700 mb-4">
              Send Us a Message
            </h2>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Message</label>
              <textarea
                className="w-full border border-gray-300 rounded-lg px-4 py-2 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Write your message..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition font-semibold w-full md:w-auto"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

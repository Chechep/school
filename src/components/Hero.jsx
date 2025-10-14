import { useState } from "react";

export default function Hero() {
  const [showModal, setShowModal] = useState(false);

  return (
    <section
      className="relative bg-green-700 text-white py-32 px-6 text-center flex flex-col items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=60')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-green-800/60"></div>
      <div className="relative z-10 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Empowering Young Minds for a Brighter Future
        </h1>
        <p className="text-lg md:text-xl mb-8 text-gray-100">
          Welcome to Light Junior Academy where faith, knowledge and purpose come together and every child shines.
        </p>

        {/* Apply Button */}
        <button
          onClick={() => setShowModal(true)}
          className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-full shadow-lg transform hover:scale-105 transition duration-300"
        >
          Apply Now
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 text-green-900 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-4 text-green-700 hover:text-green-900 text-xl"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-4 text-center text-green-700">
              Admission Requirements
            </h2>
            <ul className="list-disc list-inside space-y-2 text-sm md:text-base">
              <li>Completed application form</li>
              <li>Copy of birth certificate</li>
              <li>Two recent passport-size photos</li>
              <li>Previous school report (if applicable)</li>
              <li>Interview with the admissions team</li>
            </ul>
            <div className="text-center mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-full"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

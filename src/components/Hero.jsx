export default function Hero() {
    return (
      <section className="bg-green-600 text-white py-20">
        <div className="container mx-auto text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to Light Junior Academy
          </h1>
          <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto">
            Empowering students to achieve excellence in academics and character.
          </p>
          <button className="bg-yellow-400 text-green-800 font-semibold px-6 py-3 rounded-lg hover:bg-yellow-300 transition">
            Learn More
          </button>
        </div>
      </section>
    );
  }
  
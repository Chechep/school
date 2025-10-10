export default function Hero() {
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
            Welcome to Light Junior Academy — where learning meets inspiration,
            and every child shines.
          </p>
          <a
            href="#about"
            className="bg-white text-green-700 px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition"
          >
            Learn More
          </a>
        </div>
      </section>
    );
  }
  
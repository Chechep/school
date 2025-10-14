import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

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
      {/* Overlay */}
      <div className="absolute inset-0 bg-green-800/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Empowering Young Minds for a Brighter Future
        </h1>
        <p className="text-lg md:text-xl mb-8 text-gray-100">
          Welcome to Light Junior Academy, where faith, knowledge, and purpose
          come together — and every child shines.
        </p>

        {/* Apply Button */}
        <button
          onClick={() => navigate("/apply")}
          className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transform hover:scale-105 transition duration-300"
        >
          Apply Now
        </button>
      </div>
    </section>
  );
}

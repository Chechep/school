import Hero from "../components/Hero";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50 text-center">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl font-bold text-green-700 mb-4">
            About Light Junior Academy
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto mb-6 leading-relaxed">
            Light Junior Academy is a nurturing center for learning and growth.
            We are dedicated to developing confident, creative, and disciplined
            learners who will positively impact the world. Our approach blends
            academic excellence with character development and innovation.
          </p>
          <Link
            to="/about"
            className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Academics Section */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl font-bold text-green-700 mb-4">Academics</h2>
          <p className="text-gray-700 max-w-3xl mx-auto mb-6 leading-relaxed">
            Our curriculum is designed to foster academic excellence and
            holistic growth. We focus on building skills, creativity, and
            curiosity in each learner.
          </p>
          <Link
            to="/academics"
            className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition"
          >
            View Programs
          </Link>
        </div>
      </section>

      {/* News Highlights Section */}
      <section className="py-20 bg-gray-50 text-center">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl font-bold text-green-700 mb-4">
            Latest News & Events
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto mb-6 leading-relaxed">
            Keep up with updates, school events, and student achievements at
            Light Junior Academy.
          </p>
          <Link
            to="/news"
            className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition"
          >
            View All News
          </Link>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl font-bold text-green-700 mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto mb-6 leading-relaxed">
            Have questions about admissions or programs? Our friendly staff at
            Light Junior Academy is here to help you.
          </p>
          <Link
            to="/contact"
            className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}

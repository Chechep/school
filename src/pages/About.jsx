export default function About() {
  return (
    <div className="bg-gray-50 py-16 px-6">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-bold text-green-700 mb-6">
          About Light Junior Academy
        </h1>
        <p className="text-gray-700 max-w-3xl mx-auto mb-10">
          Light Junior Academy is a center of academic excellence and moral growth.
          Since our founding, we’ve been committed to nurturing every student’s
          potential by providing a balanced education that develops both
          intellect and character.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12 text-left">
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-green-700 mb-3">
              Our Mission
            </h2>
            <p className="text-gray-600 leading-relaxed">
              To empower students with quality education, critical thinking, and
              lifelong values that prepare them to make positive contributions
              to society.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-green-700 mb-3">
              Our Vision
            </h2>
            <p className="text-gray-600 leading-relaxed">
              To be a leading institution recognized for academic excellence,
              integrity, and innovation in shaping future leaders.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=60"
            alt="Students learning"
            className="rounded-2xl shadow-lg mx-auto"
          />
        </div>
      </div>
    </div>
  );
}

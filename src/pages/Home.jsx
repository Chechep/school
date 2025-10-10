import Hero from "../components/Hero";

export default function Home() {
  return (
    <div>
      <Hero />

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto text-center px-6">
          <h2 className="text-3xl font-bold text-green-700 mb-6">
            Why Choose Light Junior Academy?
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto mb-8">
            At Light Junior Academy, we nurture curiosity, creativity, and
            confidence in every student. Our dedicated teachers, modern
            facilities, and supportive environment ensure holistic learning and
            growth.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="text-green-700 font-semibold text-xl mb-2">
                Academic Excellence
              </h3>
              <p className="text-gray-600">
                We provide top-quality education guided by national standards
                and global best practices.
              </p>
            </div>

            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="text-green-700 font-semibold text-xl mb-2">
                Co-Curricular Activities
              </h3>
              <p className="text-gray-600">
                Students enjoy sports, clubs, and arts to develop leadership and
                teamwork skills.
              </p>
            </div>

            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="text-green-700 font-semibold text-xl mb-2">
                Supportive Environment
              </h3>
              <p className="text-gray-600">
                We believe every child deserves care, respect, and equal
                opportunity to thrive.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function Academics() {
    const programs = [
      {
        title: "Early Childhood Education",
        description:
          "Our kindergarten program focuses on nurturing curiosity and foundational skills through fun, interactive learning experiences.",
        icon: "🧩",
      },
      {
        title: "Primary School",
        description:
          "Building strong academic and moral foundations for pupils from Grade 1 to 8, guided by the CBC curriculum.",
        icon: "📚",
      },
      {
        title: "High School",
        description:
          "Providing advanced academic programs, leadership training, and extracurricular activities for holistic development.",
        icon: "🎓",
      },
      {
        title: "STEM Program",
        description:
          "Encouraging innovation and critical thinking through hands-on projects in science, technology, engineering, and mathematics.",
        icon: "🔬",
      },
      {
        title: "Arts & Culture",
        description:
          "Nurturing creativity through music, drama, and art programs that celebrate cultural diversity and talent.",
        icon: "🎨",
      },
      {
        title: "Sports Academy",
        description:
          "Promoting fitness, teamwork, and discipline through athletics, football, basketball, and other sporting activities.",
        icon: "⚽",
      },
    ];
  
    return (
      <div className="bg-gray-50 py-16 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold text-green-700 mb-6">
            Academic Programs
          </h1>
          <p className="text-gray-700 max-w-3xl mx-auto mb-10">
            At Light Junior Academy, we offer a comprehensive academic journey from
            early education to advanced learning, guided by dedicated teachers and
            a nurturing environment.
          </p>
  
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition"
              >
                <div className="text-5xl mb-4">{program.icon}</div>
                <h3 className="text-xl font-semibold text-green-700 mb-2">
                  {program.title}
                </h3>
                <p className="text-gray-600">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  
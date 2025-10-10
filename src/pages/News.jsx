import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function News() {
  const [news, setNews] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const mockNews = [
      {
        id: 1,
        title: "Light Junior Academy Opens New Science Lab",
        date: "October 10, 2025",
        description:
          "Our state-of-the-art science lab has officially opened to help students explore hands-on experiments and boost STEM learning.",
        content:
          "Light Junior Academy is proud to announce the opening of its new Science Lab. This facility provides students with modern equipment to perform chemistry and physics experiments safely and effectively. The launch ceremony was attended by teachers, parents, and local leaders who praised the school’s commitment to innovation.",
        image:
          "https://images.unsplash.com/photo-1581092334569-9860e4d4d1d2?auto=format&fit=crop&w=900&q=60",
      },
      {
        id: 2,
        title: "Sports Day 2025 – A Day to Remember",
        date: "September 22, 2025",
        description:
          "Students showcased incredible talent and teamwork during this year’s Sports Day. Parents and teachers joined in the fun!",
        content:
          "The 2025 Sports Day was full of energy and excitement. Students participated in a variety of track and field events, and the event concluded with an award ceremony celebrating excellence in sportsmanship.",
        image:
          "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=60",
      },
      {
        id: 3,
        title: "Annual Music Festival Celebrates Creativity",
        date: "August 15, 2025",
        description:
          "The annual music festival brought together performances from different classes — a showcase of talent and unity.",
        content:
          "Music filled the air at Greenfield Academy’s annual Music Festival. Students performed solo and group pieces across various genres. The event aimed to promote creativity, teamwork, and confidence in our learners.",
        image:
          "https://images.unsplash.com/photo-1485841890310-6a055c88698a?auto=format&fit=crop&w=900&q=60",
      },
    ];
    setNews(mockNews);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="container mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-green-700 mb-8 text-center">
          Latest News & Events
        </h1>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {news.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h2 className="text-xl font-semibold text-green-700 mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-gray-500 mb-3">{item.date}</p>
                <p className="text-gray-700 mb-4">{item.description}</p>
                <button
                  className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
                  onClick={() => navigate(`/news/${item.id}`, { state: item })}
                >
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

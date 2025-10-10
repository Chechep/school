import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function SingleNews() {
  const location = useLocation();
  const navigate = useNavigate();
  const news = location.state;

  const [related, setRelated] = useState([]);

  useEffect(() => {
    if (!news) {
      navigate("/news");
      return;
    }

    // Sample mock data for related articles
    const allNews = [
      {
        id: 1,
        title: "Light Junior Academy Opens New Science Lab",
        date: "October 10, 2025",
        description:
          "Our state-of-the-art science lab has officially opened to help students explore hands-on experiments and boost STEM learning.",
        image:
          "https://images.unsplash.com/photo-1581092334569-9860e4d4d1d2?auto=format&fit=crop&w=900&q=60",
      },
      {
        id: 2,
        title: "Sports Day 2025 – A Day to Remember",
        date: "September 22, 2025",
        description:
          "Students showcased incredible talent and teamwork during this year’s Sports Day. Parents and teachers joined in the fun!",
        image:
          "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=60",
      },
      {
        id: 3,
        title: "Annual Music Festival Celebrates Creativity",
        date: "August 15, 2025",
        description:
          "The annual music festival brought together performances from different classes — a showcase of talent and unity.",
        image:
          "https://images.unsplash.com/photo-1485841890310-6a055c88698a?auto=format&fit=crop&w=900&q=60",
      },
    ];

    // Filter out current article and randomly pick up to 2–3 others
    const filtered = allNews.filter((item) => item.id !== news.id);
    const shuffled = filtered.sort(() => 0.5 - Math.random());
    setRelated(shuffled.slice(0, 3));
  }, [news, navigate]);

  if (!news) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="container mx-auto max-w-3xl">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="bg-green-600 text-white px-4 py-2 rounded-md mb-6 hover:bg-green-700 transition"
        >
          ← Back
        </button>

        {/* Article */}
        <img
          src={news.image}
          alt={news.title}
          className="w-full h-64 object-cover rounded-xl mb-6"
        />
        <h1 className="text-3xl font-bold text-green-700 mb-2">
          {news.title}
        </h1>
        <p className="text-sm text-gray-500 mb-4">{news.date}</p>
        <p className="text-gray-700 leading-relaxed mb-10">{news.content}</p>

        {/* Related Articles Section */}
        {related.length > 0 && (
          <div className="mt-10 border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-semibold text-green-700 mb-6">
              Related Articles
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {related.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-green-700 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-2">{item.date}</p>
                    <p className="text-gray-700 text-sm mb-3">
                      {item.description}
                    </p>
                    <button
                      onClick={() =>
                        navigate(`/news/${item.id}`, { state: item })
                      }
                      className="bg-green-600 text-white px-3 py-1.5 rounded-md hover:bg-green-700 text-sm transition"
                    >
                      Read More
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

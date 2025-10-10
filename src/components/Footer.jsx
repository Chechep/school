import { Facebook, Instagram, Twitter } from "lucide-react"; // npm install lucide-react

export default function Footer() {
  return (
    <footer className="bg-green-800 text-white py-10 mt-10">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8 text-center md:text-left">
        

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <p className="text-green-100 text-sm">
            📍 Nairobi, Kenya <br />
            📞 +254 712 345 678 <br />
            ✉️ info@lightjunioracademy.ac.ke
          </p>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex justify-center md:justify-start space-x-5">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-300 transition"
            >
              <Facebook size={22} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-300 transition"
            >
              <Instagram size={22} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-300 transition"
            >
              <Twitter size={22} />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-green-700 mt-8 pt-4 text-center text-sm text-green-200">
        © {new Date().getFullYear()}
          <p className="text-green-100 text-sm leading-relaxed">
            Nurturing Minds • Building Futures <br />
            <span className="font-semibold">IN GOD WE TRUST</span>
          </p>
      </div>
    </footer>
  );
}

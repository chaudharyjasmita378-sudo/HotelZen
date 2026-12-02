import { NavLink } from 'react-router-dom'

interface IFooterProps {
 companyName?: string;
  developerName?: string;
}

export const Footer = ({companyName = "HotelZen", developerName = "Jasmita",}: IFooterProps) => {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4">Contact Us</h3>
            <p className="mb-2 text-sm sm:text-base">Email: info@hotelzen.com</p>
            <p className="mb-2 text-sm sm:text-base">Phone: +091506011</p>
            <p className="text-sm sm:text-base">Address: Kathmandu, Nepal</p>
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4">Join Us</h3>
            <div className="flex gap-4 justify-center sm:justify-start">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition"
              >
                Facebook
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 transition"
              >
                Instagram
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li><NavLink to="/" className="hover:text-blue-400 transition">Home</NavLink></li>
              <li><NavLink to="/the-rooms" className="hover:text-blue-400 transition">Rooms</NavLink></li>
              <li><NavLink to="/food" className="hover:text-blue-400 transition">Dining</NavLink></li>
            </ul>
          </div>

        </div>
        <hr className="border-gray-700 mb-6" />
        <div className="text-center">
          <p className="text-gray-400 text-sm sm:text-base">
            © 2024 {companyName}. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs sm:text-sm mt-2">
            Developed by{" "}
            <span className="text-blue-400 font-semibold underline hover:text-red-300 cursor-pointer">
              {developerName}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};
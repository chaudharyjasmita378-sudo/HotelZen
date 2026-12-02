
interface IHeadingProps {
  brandName?: string;
}


// export const Heading = ({ brandName = "HotelZen" }: IHeadingProps) => {
//   return (
//     <header className="bg-blue-700 text-white shadow-lg fixed w-full top-0 z-50">
//       <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
//         <div className="text-2xl font-bold">
//           {brandName}
//         </div>
//         <ul className="flex gap-4 sm:gap-6 flex-wrap overflow-x-auto">
//               <li><NavLink to="/" className="hover:text-black hover:underline whitespace-nowrap">Home</NavLink></li>
//              <li><NavLink to="/the-rooms" className="hover:text-black hover:underline whitespace-nowrap">The Rooms</NavLink></li>
//              <li><NavLink to="/food" className="hover:text-black hover:underline whitespace-nowrap">Food & Drink</NavLink></li>
//              <li><NavLink to="/contact" className="hover:text-black hover:underline whitespace-nowrap">Contact</NavLink></li>
//             </ul>
//     </nav>
//      </header>
//   )
// }

import { useState } from "react";
import { NavLink } from "react-router-dom";

export const Heading = ({ brandName = "HotelZen" }: IHeadingProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-blue-700 text-white shadow-lg fixed w-full top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Brand */}
        <div className="text-2xl font-bold">
          {brandName}
        </div>
        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6">
          <li><NavLink to="/" className="hover:text-black hover:underline">Home</NavLink></li>
          <li><NavLink to="/the-rooms" className="hover:text-black hover:underline">The Rooms</NavLink></li>
          <li><NavLink to="/food" className="hover:text-black hover:underline">Food & Drink</NavLink></li>
          <li><NavLink to="/contact" className="hover:text-black hover:underline">Contact</NavLink></li>
        </ul>
        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </nav>
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-800 w-full">
          <ul className="flex flex-col items-center gap-6 py-6">
            <li><NavLink to="/" onClick={() => setIsOpen(false)}>Home</NavLink></li>
            <li><NavLink to="/the-rooms" onClick={() => setIsOpen(false)}>The Rooms</NavLink></li>
            <li><NavLink to="/food" onClick={() => setIsOpen(false)}>Food & Drink</NavLink></li>
            <li><NavLink to="/contact" onClick={() => setIsOpen(false)}>Contact</NavLink></li>
          </ul>
        </div>
      )}
    </header>
  );
};
  
    

   





import { useEffect } from "react";
import { Heading } from "../components/Heading";
import { Footer, } from "../components/Footer";

export default function Food(){

   // 👇 Scroll to top when page loads
    useEffect(() => {
      window.scrollTo(0, 0);
     }, []);
     
    return(
        <>
         <Heading  />
    <section className="relative bg-[#1f1f1f] text-center text-white py-24 px-4 overflow-hidden"> 
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Food and drink </h1>
        <h2 className="text-2xl md:text-4xl font-semibold mb-6"> Live in the heart of HotelZen</h2>
        <p className="text-lg md:text-xl font-medium"> Breakfast, lunch and dinner.🍴🥗</p>
        <p className="text-gray-300 mt-2 text-base md:text-lg">  With us you will find something for every taste. </p>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-24 bg-[#e8e1d6]"
        style={{  clipPath: "polygon(0 40%, 50% 100%, 100% 40%, 100% 100%, 0 100%)"}} >
      </div>
   </section> 

<section className="py-16 bg-blue-50 px-4">
  <div className="max-w-7xl mx-auto space-y-20">

   
     {/* Breakfast Section */}
<div className="max-w-7xl mx-auto px-4 py-10">

  <div className="flex flex-col lg:flex-row items-center gap-8">

    {/* Left - Menu Card */}
    <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition duration-300">

      <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 border-b pb-2">
        Breakfast
      </h3>

      <p className="text-gray-500 italic mb-6 text-sm sm:text-base">
        “Start your day with a wholesome Nepali breakfast.”
      </p>

      <ul className="space-y-5">
        {/* Sel Roti */}
        <li className="group bg-gray-50 hover:bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition duration-300">
          <div className="flex justify-between items-center">
            <h4 className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition">
              Sel Roti
            </h4>
            <span className="bg-orange-500 text-white text-sm px-4 py-1 rounded-full shadow-md">
              Rs. 150
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Traditional Nepali rice doughnut, crispy outside and soft inside.
          </p>
        </li>

        {/* Aloo Tama */}
        <li className="group bg-gray-50 hover:bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition duration-300">
          <div className="flex justify-between items-center">
            <h4 className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition">
              Aloo Tama
            </h4>
            <span className="bg-orange-500 text-white text-sm px-4 py-1 rounded-full shadow-md">
              Rs. 250
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Potato and bamboo shoot curry, a light and flavorful breakfast option.
          </p>
        </li>

        {/* Chiya & Toast */}
        <li className="group bg-gray-50 hover:bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition duration-300">
          <div className="flex justify-between items-center">
            <h4 className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition">
              Chiya & Toast
            </h4>
            <span className="bg-orange-500 text-white text-sm px-4 py-1 rounded-full shadow-md">
              Rs. 200
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Classic Nepali tea served with buttered toast for a simple morning.
          </p>
        </li>

        {/* Chiura & Yogurt */}
        <li className="group bg-gray-50 hover:bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition duration-300">
          <div className="flex justify-between items-center">
            <h4 className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition">
              Chiura & Yogurt
            </h4>
            <span className="bg-orange-500 text-white text-sm px-4 py-1 rounded-full shadow-md">
              Rs. 180
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Flattened beaten rice served with fresh yogurt and a hint of sugar.
          </p>
        </li>
      </ul>
    </div>

    {/* Right - Image */}
    <div className="w-full lg:w-1/2">
      <img
        src="https://media.istockphoto.com/id/2190780246/photo/sel-roti-very-popular-nepali-snacks-sweet-bread.webp?a=1&b=1&s=612x612&w=0&k=20&c=pvez8Nve8fhA1ribitRGxqw5UBbdxBQwPZ7tSHhHbBA="
        alt="Breakfast"
        className="w-full h-64 sm:h-80 lg:h-full object-cover rounded-2xl shadow-xl"
      />
    </div>
  </div>
</div>


     
{/* Lunch Section */}
<div className="max-w-7xl mx-auto px-4 py-10">

  <div className="flex flex-col lg:flex-row items-center gap-8">

    {/* Left - Menu Card */}
    <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition duration-300">

      <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 border-b pb-2">
        Lunch
      </h3>

      <p className="text-gray-500 italic mb-6 text-sm sm:text-base">
        “Recharge your afternoon with a hearty Nepali lunch.”
      </p>

      <ul className="space-y-5">
        {/* Chatamari */}
        <li className="group bg-gray-50 hover:bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition duration-300">
          <div className="flex justify-between items-center">
            <h4 className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition">
              Chatamari
            </h4>
            <span className="bg-orange-500 text-white text-sm px-4 py-1 rounded-full shadow-md">
              Rs. 350
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Nepali rice crepe topped with vegetables and spices.
          </p>
        </li>

        {/* Sekuwa Set */}
        <li className="group bg-gray-50 hover:bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition duration-300">
          <div className="flex justify-between items-center">
            <h4 className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition">
              Sekuwa Set
            </h4>
            <span className="bg-orange-500 text-white text-sm px-4 py-1 rounded-full shadow-md">
              Rs. 550
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Grilled meat pieces served with rice and vegetables.
          </p>
        </li>

        {/* Aloo Tama Set */}
        <li className="group bg-gray-50 hover:bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition duration-300">
          <div className="flex justify-between items-center">
            <h4 className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition">
              Aloo Tama Set
            </h4>
            <span className="bg-orange-500 text-white text-sm px-4 py-1 rounded-full shadow-md">
              Rs. 500
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Nepali curry made with potato, bamboo shoots, and spices, served with rice.
          </p>
        </li>

        {/* Choila */}
        <li className="group bg-gray-50 hover:bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition duration-300">
          <div className="flex justify-between items-center">
            <h4 className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition">
              Choila
            </h4>
            <span className="bg-orange-500 text-white text-sm px-4 py-1 rounded-full shadow-md">
              Rs. 400
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Spicy grilled meat salad, a traditional Nepali Newari dish.
          </p>
        </li>
      </ul>
    </div>

    {/* Right - Image */}
    <div className="w-full lg:w-1/2">
      <img
        src="https://media.istockphoto.com/id/2167582759/photo/nepali-meal-of-daal-bhaat-tarkari-thakali-thali-meat-rice-vegetables-and-pickle-dhido-meal.webp?a=1&b=1&s=612x612&w=0&k=20&c=vlnzqU92fJLjhwDkijNc-O4pXAoP3kAg0tC7JuSIhuQ="
        alt="Lunch"
        className="w-full h-64 sm:h-80 lg:h-full object-cover rounded-2xl shadow-xl"
      />
    </div>
  </div>
</div>
    


   {/* Dinner Section */}
<div className="max-w-7xl mx-auto px-4 py-10">

  <div className="flex flex-col lg:flex-row items-center gap-8">

    {/* Left - Menu Card */}
    <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition duration-300">

      <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 border-b pb-2">
        Dinner
      </h3>

      <p className="text-gray-500 italic mb-6 text-sm sm:text-base">
        “End your day with a delightful dinner experience.”
      </p>

     <ul className="space-y-5">

  <li className="group bg-gray-50 hover:bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition duration-300">
    <div className="flex justify-between items-center">
      <h4 className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition">
        Dal Bhat Tarkari
      </h4>
      <span className="bg-orange-500 text-white text-sm px-4 py-1 rounded-full shadow-md">
        Rs. 450
      </span>
    </div>
    <p className="text-sm text-gray-500 mt-1">
      Traditional Nepali set with rice, lentil soup, vegetables & achar.
    </p>
  </li>

  <li className="group bg-gray-50 hover:bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition duration-300">
    <div className="flex justify-between items-center">
      <h4 className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition">
        Chicken Sekuwa
      </h4>
      <span className="bg-orange-500 text-white text-sm px-4 py-1 rounded-full shadow-md">
        Rs. 600
      </span>
    </div>
    <p className="text-sm text-gray-500 mt-1">
      Smoky grilled chicken marinated with authentic Nepali spices.
    </p>
  </li>

  <li className="group bg-gray-50 hover:bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition duration-300">
    <div className="flex justify-between items-center">
      <h4 className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition">
        Mutton Curry
      </h4>
      <span className="bg-orange-500 text-white text-sm px-4 py-1 rounded-full shadow-md">
        Rs. 750
      </span>
    </div>
    <p className="text-sm text-gray-500 mt-1">
      Rich and flavorful mutton cooked in traditional Nepali gravy.
    </p>
  </li>
  <li className="group bg-gray-50 hover:bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition duration-300">
    <div className="flex justify-between items-center">
      <h4 className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition">
        Gundruk & Dhido
      </h4>
      <span className="bg-orange-500 text-white text-sm px-4 py-1 rounded-full shadow-md">
        Rs. 500
      </span>
    </div>
    <p className="text-sm text-gray-500 mt-1">
      Authentic Nepali fermented leafy greens served with millet dhido.
    </p>
  </li>
</ul>
    </div>
    {/* Right - Image */}
    <div className="w-full lg:w-1/2">
      <img
        src="https://images.unsplash.com/photo-1588644525273-f37b60d78512?w=600&auto=format&fit=crop&q=60"
        alt="Dinner"
        className="w-full h-64 sm:h-80 lg:h-full object-cover rounded-2xl shadow-xl"
      />
    </div>
  </div>
</div>


  </div>
</section>
        <Footer  />
        </>
    )
}
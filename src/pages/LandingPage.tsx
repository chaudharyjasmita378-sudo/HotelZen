
//import hotelImg from "../assets/images/hotel.jpg";
import { useEffect } from "react";
import { Heading } from "../components/Heading";
import { Footer, } from "../components/Footer";
import { MainpageImg } from "../components/RoomImg";
//import { useState } from "react";

export default function LandingPage() {
    
   //  Scroll to top when page loads
   useEffect(() => {
      window.scrollTo(0, 0);
     }, []);
     
  return (
    <>
      <Heading  />
      <main className="max-w-7xl mx-auto px-4 pt-24">

<section
  id="home"
  className="py-16 overflow-hidden mt-3"
>
  <div
    className="relative bg-gray-900 rounded-lg overflow-hidden"
    onMouseEnter={(e) => {
      const slider = e.currentTarget.querySelector(".slider");
      slider?.classList.add("animate-slide");
    }}
    onMouseLeave={(e) => {
      const slider = e.currentTarget.querySelector(".slider");
      slider?.classList.remove("animate-slide");
    }}
  >
    <div className="flex slider">
       <img
        src="https://plus.unsplash.com/premium_photo-1661881436846-5a0f53025711?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2UlMjBvZiUyMGhvdGVsfGVufDB8fDB8fHww"
        alt="Hotel"
        className="min-w-full h-40 sm:h-56 md:h-96 object-cover"
      />
      <img
        src="https://plus.unsplash.com/premium_photo-1661963123153-5471a95b7042?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGltYWdlJTIwb2YlMjBob3RlbHxlbnwwfHwwfHx8MA%3D%3D"
        alt="Hotel"
        className="min-w-full h-40 sm:h-56 md:h-96 object-cover"
      />
       <img
        src="https://media.istockphoto.com/id/1248298343/photo/3d-rendering-of-a-luxury-restaurant-interior-at-night.webp?a=1&b=1&s=612x612&w=0&k=20&c=m4HAT3kOdvfvj7V1odHpY9GwHTgmQGlVVUrdV-0FrXw="
        alt="Hotel"
        className="min-w-full h-40 sm:h-56 md:h-96 object-cover"
      />
      <img
        src="https://images.unsplash.com/photo-1654052085358-ba452d95bf58?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTB8fGltYWdlJTIwb2YlMjBob3RlbHxlbnwwfHwwfHx8MA%3D%3D"
        alt="Hotel"
        className="min-w-full h-40 sm:h-56 md:h-96 object-cover"
      />
     
    </div>

    <h2 className="absolute top-8 left-8 text-2xl font-extrabold  text-blue-900 sm:text-3xl md:text-4xl lg:text-5xl ">
      HotelZen
    </h2>
  </div>

  <style>
    {`
      @keyframes slide {
        0% { transform: translateX(0); }
        100% { transform: translateX(-300%); }
      }

      .animate-slide {
        animation: slide 15s linear infinite;
      }
    `}
  </style>
</section>



       
        <section className="w-full bg-gray-100">
          <div className="flex flex-col items-center justify-center min-h-40 bg-blue-50 rounded-lg py-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-900 mb-6 text-center px-4">
              Welcome to Our Hotel
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-4 sm:px-6 max-w-5xl w-full">
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-gray-700 italic">"Experience luxury like never before."</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-gray-700 italic">"Your comfort is our priority."</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-gray-700 italic">"Create unforgettable memories with us."</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white flex flex-col lg:flex-row mt-10 place-content-evenly gap-6">
            <div className="h-63 w-full lg:w-90 bg-blue-100 rounded-lg shadow-lg p-5">
                <p className="text-2xl sm:text-3xl font-semibold">Unique and personal</p>
                <p className="italic mt-4 text-sm sm:text-base"> We want you to feel at home when you visit us – that means we emphasize personal attention and that we go to great lengths to ensure that you have as comfortable a stay as possible when you are our guest. </p>
                <p className="text-lg sm:text-2xl text-blue-700 mt-4 underline hover:text-black cursor-pointer">  Read more about the hotel  </p>
             </div>

            <div className="h-63 w-full lg:w-90 bg-blue-100 rounded-lg shadow-lg p-5">
                <p className="text-2xl sm:text-3xl font-semibold">The little extra</p>
               <p className="italic mt-4 text-sm sm:text-base">    We are committed to giving our guests a memorable stay. We can offer free access to the fitness center, great discounts at restaurants, and guide you to a wonderful holiday in Bergen.   </p>
               <p className="text-lg sm:text-2xl text-blue-700 mt-4 underline hover:text-black cursor-pointer">   Experience the hotel by Bike </p>
             </div>

           <div className="h-63 w-full lg:w-90 bg-blue-100 rounded-lg shadow-lg p-5">
                <p className="text-2xl sm:text-3xl font-semibold">Transportation and parking</p>
               <p className="italic mt-4 text-sm sm:text-base"> The airport bus – and most other buses – stop at Bryggen, just a 2-minute walk from the hotel. Just around the corner you will also find the Rosenkrantz parking garage. If you prefer to travel at altitude, the Fløybanen cable car is just 100 meters away.  </p>
           </div>
        </section>


         <section className="flex justify-center py-16">
            <button className="bg-black text-white px-6 sm:px-8 py-3 rounded-lg hover:text-blue-500 transition text-sm sm:text-base">
              Read reviews
            </button>
        </section>

        

    <section id="Therooms" className="py-16 bg-blue-100">
       <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 px-4">About us</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        <MainpageImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/bergen-harbour-hotel.jpg" alt="" />
        <MainpageImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/standard-twin.jpg" alt="" />
        <MainpageImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/bryggen.jpg" alt="" />
        <MainpageImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/jen-p-_7FriM3D0iw-unsplash-576x768.jpg" alt="" />
        <MainpageImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/bergen-harbour-standard-double-retusjert-1-1024x683-1-600x400.png" alt="" />
        <MainpageImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/crew-szCvt1gP2d4-unsplash-900x568.jpg" alt="" />
        <MainpageImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/food-photographer-jennifer-pallian-DfbrRpHTLy0-unsplash-750x600.jpg" alt="" />
        <MainpageImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/plassering.jpg" alt="" />
        <MainpageImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/portopizza-1024x559.jpg" alt="" />
     </div>
    </section>


   
    

    <section  className="py-16 px-4">
    <div className="relative w-full h-64 sm:h-72 md:h-96 rounded-lg overflow-hidden shadow-lg">
    <img
      src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/jen-p-_7FriM3D0iw-unsplash-576x768.jpg"
      alt="Guest Review"
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0  bg-opacity-40 flex items-center justify-center p-4">
      <h2 className="text-white text-3xl sm:text-5xl md:text-6xl font-bold text-center">
        What our guests say about us!
      </h2>
    </div>
  </div>
</section>

  <div className=" ">
    <div className="flex place-content-evenly  pb-4" >
         <div className="overflow-x-auto scrollbar-hide ">
        <div className="flex gap-6 pb-4" style={{ width: "max-content" }}>
        <div className="bg-white rounded-lg shadow-lg p-6 w-full sm:w-80 relative z-10">
          <p className="text-yellow-400 mb-2">★★★★★</p>
          <p className="text-gray-900 italic mb-4 text-sm sm:text-base">     "An absolutely wonderful stay! The staff was incredibly attentive and the rooms were immaculate."</p>
          <p className="font-semibold text-gray-900 text-sm sm:text-base">- Mark & Lisa</p>
        </div>
       </div>
       </div>
        <div className="overflow-x-auto scrollbar-hide ">
       <div className="flex gap-6 pb-4" style={{ width: "max-content" }}>
        <div className="bg-white rounded-lg shadow-lg p-6 w-full sm:w-80 relative z-10">
          <p className="text-yellow-400 mb-2">★★★★★</p>
          <p className="text-gray-900 italic mb-4 text-sm sm:text-base">    "Outstanding service and beautiful views. We'll definitely be coming back for our anniversary!"</p>
          <p className="font-semibold text-gray-900 text-sm sm:text-base">- Sarah Johnson</p>
       </div>
       </div>
        </div>
      <div className="overflow-x-auto scrollbar-hide ">
       <div className="flex gap-6 pb-4" style={{ width: "max-content" }}>
        <div className="bg-white rounded-lg shadow-lg p-6 w-full sm:w-80 relative z-10">
          <p className="text-yellow-400 mb-2">★★★★★</p>
          <p className="text-gray-900 italic mb-4 text-sm sm:text-base">    "The location is perfect, and the amenities exceeded all my expectations. Highly recommended!"</p>
          <p className="font-semibold text-gray-900 text-sm sm:text-base">- David Chen</p>
       </div>
     </div>
     </div>     
    </div>
  </div>
{/* </section> */}

      <section className="py-16 bg-blue-100 px-4">
         <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8">Our Location</h2>
        <div className="rounded-lg shadow-lg overflow-hidden h-64 sm:h-80 md:h-96">
         <iframe  src="https://www.google.com/maps?q=Ambition+College,+Kathmandu&output=embed"
            width="100%" height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
           ></iframe>
        </div>
      </section>
      </main>
      <Footer/>
    </>
  );
}



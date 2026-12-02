import { useEffect } from "react";
import { Heading } from "../components/Heading";
import { Footer, } from "../components/Footer";
import { RoomImg } from "../components/RoomImg"

export const Room =()=>{

     // 👇 Scroll to top when page loads
      useEffect(() => {
        window.scrollTo(0, 0);
       }, []);

       
    return (
        <>
        <Heading/>
        <section className="relative bg-[#1f1f1f] text-center text-white py-24 px-4 overflow-hidden"> 
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">The rooms </h1>
              <h2 className="text-2xl md:text-4xl font-semibold mb-6"> Overnight stay in the heart of HotelZen</h2>
              <p className="text-gray-300 mt-2 text-base md:text-lg"> All of our rooms have one thing in common – they are designed to make your stay as comfortable and relaxing as possible. </p>
              <button className="mt-6 px-6 py-3 bg-blue-500 text-white font-semibold rounded-full hover:bg-black border-2 border-white">Book Now</button>
             </div>
            <div className="absolute bottom-0 left-0 w-full h-24 bg-[#e8e1d6]"
               style={{  clipPath: "polygon(0 40%, 50% 100%, 100% 40%, 100% 100%, 0 100%)"}} >
              </div>
        </section>

    <section className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-10 text-gray-800"> Our Rooms </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <RoomImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/Superior-King-Room-3-1024x688-1.jpg" alt="Standard double"/>
                <RoomImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/superior-twin.jpg" alt="Standard twin"/>
                <RoomImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/507-standard-room-1-scaled-1.jpg" alt="Superior single"/>
                <RoomImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/13-1-1-scaled-1.jpg" alt="Superior twin"/>
                 <RoomImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/Bergen-Harbour-Standard-Single-1-1024x614-1.png" alt="Economy single"/>
                <RoomImg src="https://bergenharbourhotel.no/wp-content/uploads/2024/01/Bergen-Harbour-Standard-Queen-bedroom-scaled-e1648711820671.jpg" alt="Economy twin"/>
            </div>
        </div>
    </section>

    <section className="bg-gray-100 py-16 mt-16">
    <div className="max-w-5xl mx-auto px-4 text-center text-black">
         <h2 className="text-3xl md:text-4xl font-bold mb-6"> Would you also like <br/>to stay with us and enjoy<br/> HotelZen? </h2>
         <p className="text-lg mb-8">We are here to help you. Experience comfort, luxury and unforgettable moments. </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
           <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:text-black ">
            Book Your Room
          </button>

          <button className="border-2 border-white bg-black text-white px-6 py-3 rounded-xl font-semibold  hover:text-blue-600 ">
            Ask Us Anything
          </button>
        </div>
   </div>
   </section>

        <Footer/>
        </>
    )
}
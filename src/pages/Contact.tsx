import { useEffect } from "react";
import { Heading } from "../components/Heading";
import { Footer, } from "../components/Footer";

export default function Contact() { 
   
   // 👇 Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
   }, []);

    return (
        <>
    <Heading/>
    <section className="relative bg-[#1f1f1f] text-center text-white py-24 px-4 overflow-hidden mt-10">
      <div className="max-w-4xl mx-auto">
         <h1 className="text-4xl md:text-6xl font-bold mb-6">Do you have any questions </h1>
         <h2 className="text-2xl md:text-4xl font-semibold mb-6"> Contact Us😊</h2>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-24 bg-[#e8e1d6]"
         style={{ clipPath: "polygon(0 40%, 50% 100%, 100% 40%, 100% 100%, 0 100%)" }} >  
      </div>
    </section>

    <section className="py-16 bg-blue-50 px-4">
       <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-8">
         <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Contact Us</h2>
         <p className="text-gray-600 mb-8 text-center">Have questions or special requests? We’re here to help! </p>
         <form className="space-y-6">
        <div>
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              placeholder="Your first name"
             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
        </div>

       <div>
         <label className="block text-gray-700 font-semibold mb-2" htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="you@example.com"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
       </div>
       <div>
         <label className="block text-gray-700 font-semibold mb-2" htmlFor="message">What you’re wondering</label>
         <textarea
          id="message"
          rows={5}
          placeholder="Write your question or request here..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
         ></textarea>
       </div>

      <div className="text-center">
        <button
          type="submit"
          className="bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-600 transition"
        >
          Send Message
        </button>
      </div>
    </form>
  </div>
</section>

    <Footer  />
    </>
    )
}
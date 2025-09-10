import React from "react";
import Heading from "../Components/Heading";

function Contact() {
  return (
    <>
      <Heading text={"contact section "} />

      <div className="flex items-center justify-center my-6">
        <div className="w-16 h-1 bg-sky-950 mx-2"></div>
        <span className="text-2xl">★</span>
        <div className="w-16 h-1 bg-sky-950 mx-2"></div>
      </div>

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden w-full">
        <div className="p-8">
          <form className="mt-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="userName"
                ></label>
                <input
                  className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-[#2c3e50] focus:outline-none transition-colors"
                  id="userName"
                  type="text"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="userAge"
                ></label>
                <input
                  className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-[#2c3e50] focus:outline-none transition-colors"
                  id="userAge"
                  type="number"
                  placeholder="Enter your age"
                />
              </div>
            </div>

            <div className="mb-6">
              <label
                className="block text-gray-700 text-sm font-medium mb-2"
                htmlFor="userEmail"
              ></label>
              <input
                className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-[#2c3e50] focus:outline-none transition-colors"
                id="userEmail"
                type="email"
                placeholder="Enter your email"
              />
            </div>

            <div className="mb-8">
              <label
                className="block text-gray-700 text-sm font-medium mb-2"
                htmlFor="userPassword"
              ></label>
              <input
                className="w-full bg-transparent border-b border-gray-300 py-3 focus:border-[#2c3e50] focus:outline-none transition-colors"
                id="userPassword"
                type="password"
                placeholder="Enter your password"
              />
            </div>

            <div className="flex justify-center">
              <button className="bg-[#1abc9c] hover:bg-[#16a085] text-white font-semibold py-3 px-8 rounded-lg transition-colors">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Contact;

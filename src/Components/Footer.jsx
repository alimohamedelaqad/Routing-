import React from "react";

function Footer() {
  return (
    <>
      <footer className="bg-[#2C3E50] text-white py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {/* Location */}
          <div>
            <h3 className="text-xl font-bold uppercase mb-4">Location</h3>
            <p>2215 John Daniel Drive</p>
            <p>Clark, MO 65243</p>
          </div>

          {/* Around the Web */}
          <div>
            <h3 className="text-xl font-bold uppercase mb-4">Around the Web</h3>
            <div className="flex justify-center space-x-4">
              <a
                href="#"
                className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-[#2C3E50] transition"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-[#2C3E50] transition"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-[#2C3E50] transition"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-[#2C3E50] transition"
              >
                <i className="fas fa-globe"></i>
              </a>
            </div>
          </div>


          <div>
            <h3 className="text-xl font-bold uppercase mb-4">
              About Freelancer
            </h3>
            <p>
              Freelance is a free to use, licensed Bootstrap theme created by
              Route
            </p>
          </div>

        </div>
      </footer>
    </>
  );
}

export default Footer;

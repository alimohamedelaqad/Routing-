import React from "react";
import Heading from "../Components/Heading";

function About() {
  return (
    <>
      <Heading text={"about component"} />

      <div className="flex items-center justify-center my-6">
        <div className="w-16 h-1 bg-white mx-2"></div>
        <span className="text-2xl">★</span>
        <div className="w-16 h-1 bg-white mx-2"></div>
      </div>
      <div className="grid md:grid-cols-2 gap-8 mt-12">
        <div className="text-white">
          <p className="mb-4">
            Freelancer is a free bootstrap theme created by Route. The download
            includes the complete source files including HTML, CSS, and
            JavaScript as well as optional SASS stylesheets for easy
            customization.
          </p>
        </div>
        <div className="text-white">
          <p className="mb-4">
            Freelancer is a free bootstrap theme created by Route. The download
            includes the complete source files including HTML, CSS, and
            JavaScript as well as optional SASS stylesheets for easy
            customization.
          </p>
        </div>
      </div>
    </>
  );
}







export default About;





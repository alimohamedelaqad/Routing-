import { useState } from "react";
import Heading from "../Components/Heading";

const images = Object.values(
  import.meta.glob("../assets/img/*", { eager: true, import: "default" })
);

function Portfolio() {
  const [openModal, setOpenModal] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const handleUserClick = (e) => {
    setImageUrl(e.target.getAttribute("src"));
    setOpenModal(true);
  };

  return (
    <>
      <Heading text={"portfolio section"} />
      <div className="flex items-center justify-center my-6">
        <div className="w-16 h-1 bg-sky-950 mx-2"></div>
        <span className="text-2xl">★</span>
        <div className="w-16 h-1 bg-sky-950 mx-2"></div>
      </div>
      <div className="row">
        {images.map((image, index) => (
          <div className="sm:w-full md:w-1/2 lg:w-1/3" key={index}>
            <img
              onClick={(e) => {
                handleUserClick(e);
              }}
              src={image}
              className="w-full p-2"
              alt=""
            />
          </div>
        ))}
      </div>

      {/* modaling section  */}

      {openModal && (
        <div className=" fixed inset-0 z-10 center">
          <div
            onClick={() => setOpenModal(false)}
            className="bg-sky-950 opacity-75 absolute w-full h-full z-20"
          ></div>
          <img
            src={imageUrl}
            className="w-1/2 relative z-30"
            alt="Modal Image"
          />
        </div>
      )}
    </>
  );
}

export default Portfolio;

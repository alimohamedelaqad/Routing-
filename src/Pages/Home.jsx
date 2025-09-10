import React from 'react'
import Heading from '../Components/Heading'
import image from '../assets/avataaars.svg'

function Home() {
  console.log(image)
  return (
    <>
    <img src={image} className='w-1/6 mx-auto' alt="" />
    <Heading text={'start framework'}/>
        <div className=" text-white text-center py-5">
      <h1 className="text-4xl md:text-5xl font-bold uppercase"></h1>

      {/* star with lines */}
      <div className="flex items-center justify-center my-6">
        <div className="w-16 h-1 bg-white mx-2"></div>
        <span className="text-2xl">★</span>
        <div className="w-16 h-1 bg-white mx-2"></div>
      </div>

      <p className="text-lg">
        Graphic Artist - Web Designer - Illustrator
      </p>
    </div>
    </>

  )
}

export default Home
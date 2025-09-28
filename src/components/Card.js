import React from 'react'
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa"
import { FiChevronLeft, FiChevronRight } from "react-icons/fi"

const Card = ({ reviews, leftclickHandler, RightclickHandler, supriseHandler }) => {
  const { name, job, image, text } = reviews

  return (
    <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md mx-auto text-center min-h-[400px] flex flex-col justify-between">

      {/* Top Section */}
      <div>
        {/* Image */}
        <div className="flex justify-center mb-4">
          <img 
            src={image} 
            alt={name} 
            className="w-28 h-28 rounded-full object-cover border-4 border-blue-600 shadow-lg"
          />
        </div>

        {/* Name */}
        <h2 className="text-2xl font-semibold text-gray-800">{name}</h2>

        {/* Job */}
        <p className="text-blue-600 font-medium uppercase tracking-wide text-sm">{job}</p>

        {/* Testimonial Text (scrollable, scrollbar hidden) */}
        <p
          className="cursor-pointer text-gray-700 text-left mt-4 text-base leading-relaxed px-4 h-24 overflow-y-auto"
          style={{
            scrollbarWidth: 'none',  // For Firefox
            msOverflowStyle: 'none'  // For IE and Edge
          }}
        >
          <FaQuoteLeft className="inline text-blue-400 mr-2 align-text-top" />
          {text}
          <FaQuoteRight className="inline text-blue-400 ml-2 align-text-bottom" />
        </p>

      </div>

      {/* Bottom Section: Buttons */}
      <div>
        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={leftclickHandler}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
            <FiChevronLeft />
          </button>
          <button
            onClick={RightclickHandler}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
            <FiChevronRight />
          </button>
        </div>

        <div className="mt-4">
          <button 
            onClick={supriseHandler}
            className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg shadow hover:bg-gray-300 transition">
            Surprise Me
          </button>
        </div>
      </div>

    </div>
  )
}

export default Card

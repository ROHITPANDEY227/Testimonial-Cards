import React, { useState } from 'react'
import Card from './Card'

const Testimonials = ({ reviews }) => {
  const [index, setIndex] = useState(0);

  const leftclickHandler = () => {
    if(index-1 < 0) setIndex(reviews.length-1);
    else setIndex(index-1);
  }

  const RightclickHandler = () => {
    if(index+1 >= reviews.length) setIndex(0);
    else setIndex(index+1);
  }

  const supriseHandler = () => {
    let RandomIndex = Math.floor(Math.random() * reviews.length);
    setIndex(RandomIndex);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] bg-gradient-to-b from-gray-10 to-gray-200 py-12 px-4">
      
      {/* Card with handlers */}
      <div className="w-full max-w-md">
        <Card 
          reviews={reviews[index]} 
          leftclickHandler={leftclickHandler} 
          RightclickHandler={RightclickHandler} 
          supriseHandler={supriseHandler} 
        />
      </div>
    </div>
  )
}

export default Testimonials

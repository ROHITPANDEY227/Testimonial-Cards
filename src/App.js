import React from "react";
import reviews from "./data";
import Testimonials from "./components/Testimonials";

const App = () => {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col items-center px-6">
      
      {/* Header */}
      <div className="mb-8 text-center mt-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">Our Testimonials</h1>
        <div className="h-1 w-32 bg-blue-600 mx-auto rounded-full"></div>
      </div>

      {/* Testimonials Component */}
      <Testimonials reviews={reviews} />

    </div>
  );
};

export default App;

import React from "react";

const Hero = () => {

    // Function to scroll down to the products section
  const scrollToProducts = () => {
    const productsSection = document.getElementById("products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div className="relative w-full h-screen flex items-center justify-center">
      {/* Background Video */}
      <video 
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay 
        loop 
        muted 
        playsInline
      >
        <source src="https://videos.pexels.com/video-files/5889074/5889074-uhd_2560_1440_25fps.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay to Darken Video (Optional) */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Hero Content */}
      <div className="relative text-center text-white px-4 py-10">
        <h1 className="text-5xl font-bold mb-4">Your Gateway to Quality</h1>
        <p className="text-lg text-gray-200 mb-8">
          Discover our premium selection of products
        </p>
        <button className="bg-gray-800 text-white px-6 py-3 rounded hover:bg-gray-700 transition-colors duration-300"
        onClick={scrollToProducts} // Trigger scroll function
        >
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default Hero;

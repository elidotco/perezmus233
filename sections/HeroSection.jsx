import React from "react";

const HeroSection = () => {
  return (
    <section className="section  mt-20 grain-texture relative" id="home">
      <div className="text-center max-w-4xl z-10 relative">
        <h1 className=" text-6xl md:text-8xl font-bold mb-8  ">
          Spreading God's Love
        </h1>
        <p className="hero-subtitle text-xl md:text-2xl opacity-90 mb-12 font-light tracking-wide">
          Through Music
        </p>
        <p className="hero-description max-w-3xl mx-auto mb-12 opacity-80 leading-relaxed text-lg">
          Perez Musik is a music minister called to spread the gospel through
          worship as God moves across the earth in these times.
        </p>
        <button className="hero-button cta-button text-lg">
          Explore Music
        </button>
      </div>
    </section>
  );
};

export default HeroSection;

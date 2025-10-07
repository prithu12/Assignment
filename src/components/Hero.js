import React from 'react';

const Hero = () => {
  return (
    <main className="hero-gradient">
      <div className="container mx-auto px-6 pt-12">
        <div className="flex flex-col lg:flex-row items-center">
          
          {/* Left Column: Text Content */}
          <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0" data-aos="fade-right">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Your Resume <br />
              <span className="text-[#FF2D55] relative inline-block">
                Deserves A Yes
                <svg className="underline-svg" viewBox="0 0 292 12" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                  <path d="M1 8.24395C33.4286 1.24395 119.8 -4.25605 291 8.24395" stroke="#FF2D55" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </span>
              Let's <br />
              Make It Happen
            </h1>
            <p className="mt-6 max-w-md mx-auto lg:mx-0 text-gray-600 leading-relaxed">
              If Your Resume Isn't Getting Responses, It's Time For An Upgrade. Get An ATS-Optimized Resume Crafted By HR Experts To Help You Land More Interviews. Our Resumes Are Designed To Get Your Foot In The Door And Place Your Name At The Top Of The Shortlist.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="#" className="w-full sm:w-auto text-center font-semibold text-[#FF2D55] bg-white border-2 border-[#FF2D55] py-3 px-8 rounded-full hover:bg-pink-50 transition-colors">
                RESUME PAKAGES
              </a>
              <a href="#" className="w-full sm:w-auto text-center font-semibold text-white bg-[#FF2D55] py-3 px-8 rounded-full btn-shadow hover:bg-opacity-90 transition-transform">
                CONTACT US
              </a>
            </div>
          </div>

          {/* Right Column: Image and Cards */}
          <div className="lg:w-1/2 flex justify-center lg:justify-end relative" data-aos="fade-left">
            <div className="relative w-full max-w-sm mx-auto lg:mx-0 lg:mr-0">
              {/* Decorative circle behind the image */}
              <div className="absolute inset-0 bg-pink-200/50 rounded-full transform scale-110 aspect-square"></div>
              <img 
                src="Hero.png" 
                alt="Happy student with backpack and books" 
                className="w-full h-auto relative z-10"
              />
              
              {/* Card 1: Instructor Rating */}
              <div className="absolute bottom-20 -left-2 sm:bottom-24 sm:-left-10 bg-white/80 backdrop-blur-md rounded-xl shadow-lg p-2 sm:p-4 flex items-center space-x-2 sm:space-x-3 z-20">
                <span className="text-2xl sm:text-4xl font-bold text-[#00C48C]">4.9</span>
                <div>
                  <div className="flex">
                    {/* Star Icons */}
                    {[...Array(5)].map((_, index) => (
                      <svg key={index} className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                      </svg>
                    ))}
                  </div>
                  <p className="text-[10px] sm:text-base font-semibold text-gray-700">Instructor Rating</p>
                </div>
              </div>

              {/* Card 2: Resumes Created */}
              <div className="absolute bottom-4 -right-2 sm:bottom-8 sm:right-4 bg-white/90 backdrop-blur-md rounded-xl shadow-lg p-2 sm:p-4 flex items-center space-x-2 sm:space-x-3 z-20">
                {/* Graduation Cap Icon */}
                <div className="bg-pink-100 p-2 sm:p-3 rounded-full">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#FF2D55]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0l-.07.002-.018.002-.006.001c-.004.001-.007 0-.011.001M12 10.499a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 10.499a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5zM12 21.75V15" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-lg sm:text-xl text-gray-800">260+</p>
                  <p className="text-[10px] leading-tight sm:text-sm sm:leading-normal text-gray-600">Online Resume <br /> Created</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Hero;
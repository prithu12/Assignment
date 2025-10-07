import React from 'react';

const WhatYouGet = () => {
  const features = [
    {
      id: 1,
      image:"CMS (3).png",
      title: "A Resume Format That Gets You Interviews",
      description: "Get a professionally written, keyword-optimized resume that lands in recruiter inboxes.",
      delay: "100"
    },
    {
      id: 2,
      image: "g1.png",
      title: "A Cover Letter Style That Stands Out Strong",
      description: "Stand out with a cover letter that speaks directly to the role and reflects your strengths.",
      delay: "200"
    },
    {
      id: 3,
      image: "Group 92.png",
      title: "A LinkedIn Profile That Works For You",
      description: "Attract the right eyes, start conversations, and show up in recruiter searches.",
      delay: "300"
    },
    {
      id: 4,
      image: "Group 90.png",
      title: "An Interview Strategy That Builds Confidence",
      description: "Interview preparation with real HR professionals so you speak clearly confidently.",
      delay: "400"
    }
  ];

  return (
    <section className="bg-white pt-12 pb-20">
      <div className="container mx-auto px-6 text-center">
        {/* Pill Heading */}
        <span className="inline-block bg-pink-100 text-pink-600 text-sm font-semibold px-4 py-1 rounded-full" data-aos="fade-down">
          What You Get
        </span>
        
        {/* Main Heading */}
        <h2 className="text-3xl md:text-4xl font-extrabold my-6" data-aos="fade-up">
          You're Not Just <span className="text-[#FF2D55]">Another Applicant</span> And Your<br /> Resume Shouldn't Look Like One
        </h2>
        
        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {features.map((feature) => (
            <div 
              key={feature.id}
              className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100" 
              data-aos="fade-up" 
              data-aos-delay={feature.delay}
            >
              <img 
                src={feature.image} 
                alt={`${feature.title} Icon`} 
                className="mx-auto mb-6 h-24 object-contain"
              />
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;
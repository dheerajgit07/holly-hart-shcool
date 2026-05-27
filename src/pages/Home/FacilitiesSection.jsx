import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FacilitiesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = sectionRef.current.querySelectorAll('.facility-card');
    gsap.fromTo(cards, 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.15,
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" }
      }
    );
  }, []);

  const facilities = [
    { title: "Computer Lab", desc: "Equipping students with essential digital skills through hands-on learning.", img: "https://eurointernationalschool.in/images/homepage/facilities/computer-lab.jpg" },
    { title: "Playground", desc: "Encouraging physical fitness and training for national-level competitions.", img: "https://eurointernationalschool.in/images/homepage/facilities/playground.jpg" },
    { title: "Science Lab", desc: "Inspiring curiosity and innovation with practical experiments.", img: "https://eurointernationalschool.in/images/homepage/facilities/science-lab.jpg" },
    { title: "Digital Library", desc: "Access a vast collection of e-books and resources for endless learning.", img: "https://eurointernationalschool.in/images/homepage/facilities/digital-library.jpg" },
    { title: "Finland Model Preschool", desc: "Adopting a playful, activity-based learning approach.", img: "https://eurointernationalschool.in/images/homepage/facilities/finland-model-preschool.jpg" },
    { title: "Dhamma Hall", desc: "A serene space dedicated to meditation, mindfulness, and spirituality.", img: "https://eurointernationalschool.in/images/homepage/facilities/dhamma-hall.jpg" },
    { title: "Smart Classrooms", desc: "Cutting-edge classroom technology for an engaging experience.", img: "https://eurointernationalschool.in/images/homepage/facilities/smart-classrooms.jpg" },
    { title: "Sports Complex", desc: "Train like a champion with top-tier sports facilities.", img: "https://eurointernationalschool.in/images/homepage/facilities/sports-complex.jpg" },
  ];

  return (
    <section ref={sectionRef} className="bg-slate-50 py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-4">World Class Facilities</h2>
          <div className="w-24 h-1.5 bg-orange-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facilities.map((item, index) => (
            <div key={index} className="facility-card group relative h-[400px] bg-white p-3 shadow-xl hover:shadow-2xl transition-all duration-500">
              {/* Slanted Image Container */}
              <div 
                className="h-[220px] w-full overflow-hidden" 
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0% 100%)' }}
              >
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              {/* Content */}
              <div className="p-4 text-center mt-2">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed opacity-80 group-hover:opacity-100">
                  {item.desc}
                </p>
                <div className="mt-4 w-10 h-1 bg-orange-500 mx-auto transition-all group-hover:w-16" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
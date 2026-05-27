import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function LeadershipMessage() {
  const sectionRef = useRef(null);
  const imageWrapperRef = useRef(null); 
  const contentWrapperRef = useRef(null);

  useEffect(() => {
    const image = imageWrapperRef.current;
    if (!image || !contentWrapperRef.current) return;
    
    const contentElements = contentWrapperRef.current.children;

    // 1. Image Card Entrance Animation
    gsap.fromTo(image,
      { opacity: 0, x: -40, scale: 0.98 },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        }
      }
    );

    // 2. Content Elements Staggered Fade-in
    gsap.fromTo(contentElements,
      { opacity: 0, y: 25 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentWrapperRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        }
      }
    );
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="bg-slate-50/60 py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden w-full border-b border-slate-100"
    >
      {/* Soft Decorative Ambient Background Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-slate-200/40 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* ================= LEFT SIDE: IMAGE WITH INTEGRATED NAMEPLATE ================= */}
          <div className="md:col-span-5 flex flex-col items-center">
            <div 
              ref={imageWrapperRef}
              className="w-full max-w-[320px] md:max-w-none group will-change-transform"
            >
              {/* Unique Shaped Container with Increased Height & Relative Positioning */}
              <div className="relative mx-auto w-full max-w-[290px] md:max-w-[325px] aspect-[4/5.2] overflow-hidden border-2 border-slate-200 p-2.5 bg-white transition-all duration-500 group-hover:border-slate-300 group-hover:shadow-[0_25px_50px_-20px_rgba(0,0,0,0.12)] [border-radius:40px_12px_40px_12px]">
                
                {/* Main Wrapper for Image and Overlay to Clip Corners Properly */}
                <div className="relative w-full h-full overflow-hidden [border-radius:32px_6px_32px_6px] isolation-isolate">
                  
                  {/* Inner Image (Slightly Taller & Zooming on Hover) */}
                  <img 
                    src="images/homepage/shiv-ram.jpg" 
                    alt="Shiv Ram" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400";
                    }}
                  />

                  {/* ================= INTEGRATED NAMEPLATE OVERLAY ================= */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/90 via-slate-900/75 to-transparent pt-12 pb-5 px-4 text-center">
                    <h4 className="font-bold text-lg text-white tracking-tight">
                      Shiv Ram
                    </h4>
                    <p className="text-slate-300 text-[10px] md:text-xs font-bold uppercase tracking-widest mt-1">
                      Founder & Director, EIS
                    </p>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE: CONTENT BLOCK ================= */}
          <div 
            ref={contentWrapperRef}
            className="md:col-span-7 flex flex-col justify-center text-left space-y-6"
          >
            {/* Tagline / Subtitle */}
            <span className="inline-block text-slate-600 font-bold text-xs tracking-widest uppercase bg-slate-200/60 px-4 py-1.5 rounded-full border border-slate-300/4 w-fit">
              Visionary Leadership
            </span>

            {/* Main Section Title */}
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900">
              Our Leadership
            </h2>

            {/* Big Feature Quote Paragraph */}
            <div className="relative border-l-4 border-slate-300 pl-6 my-4 transition-colors duration-300">
              <Quote className="absolute top-0 right-0 w-16 h-16 text-slate-200/60 -z-10 transform translate-x-4 -translate-y-4 pointer-events-none" />
              <p className="text-xl md:text-2xl font-medium text-slate-800 leading-relaxed italic">
                "Excellence is the need of the hour and we cannot deny the fact that it can only be achieved through continuous efforts, regular practice and creative thinking."
              </p>
            </div>

            {/* Supporting Description Paragraph */}
            <p className="text-slate-600 text-base md:text-lg leading-relaxed font-normal opacity-90">
              It is with this in mind that we, at Euro, try to provide an appropriate atmosphere so that the right thoughts take shape in catering to the all-round development of each child placed, very preciously, under our care.
            </p>

            {/* Action / Read More Button */}
            <div className="pt-2">
              <a 
                href="about-euro-international-school#director_messages"
                className="inline-flex items-center gap-2 bg-slate-900 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-[0_10px_20px_-5px_rgba(15,23,42,0.15)] hover:bg-slate-800 hover:shadow-[0_10px_20px_-5px_rgba(15,23,42,0.25)] transition-all duration-300 group"
              >
                <span>Read Director's Message</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
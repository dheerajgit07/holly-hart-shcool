import React, { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsVideoGrid() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const testimonials = [
    {
      id: 1,
      name: "Ask Aarya",
      role: "Alumni",
      youtubeUrl: "https://www.youtube.com/embed/4Rk_BL-uIEs",
      videoUrl: "videos/aryaa-short.mp4", 
      question: "Why Euro? What I Love About Euro?",
      image: "images/homepage/testimonials/aryaa-testimonials/image.jpg"
    },
    {
      id: 2,
      name: "Ask Kiran",
      role: "School Psychologist",
      youtubeUrl: "https://www.youtube.com/embed/KZ5daWc-03I",
      videoUrl: "videos/kiran-short.mp4",
      question: "Why Euro? Why Euro Feels Like family?",
      image: "images/homepage/testimonials/kiran-testimonials/image.jpg"
    },
    {
      id: 3,
      name: "Ask Kavita",
      role: "Parent",
      youtubeUrl: "https://www.youtube.com/embed/rHZ1SU_gHgo",
      videoUrl: "videos/kavita-short.mp4",
      question: "Why Euro? What Euro Means?",
      image: "images/homepage/testimonials/kavita-testimonials/image.jpg"
    }
  ];

  useEffect(() => {
    if (cardsRef.current.length > 0) {
      gsap.fromTo(cardsRef.current,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          }
        }
      );
    }
  }, []);

  const handleMouseEnter = (e) => {
    const video = e.currentTarget.querySelector('video');
    if (video) {
      video.currentTime = 0;
      video.play().catch(err => console.log("Video play interrupted:", err));
      
      video.hoverTimer = setTimeout(() => {
        video.pause();
      }, 2000);
    }
  };

  const handleMouseLeave = (e) => {
    const video = e.currentTarget.querySelector('video');
    if (video) {
      clearTimeout(video.hoverTimer);
      video.pause();
      video.currentTime = 0;
    }
  };

  return (
    <section 
      ref={sectionRef} 
      // Slight adjustment: Changed py-20 to py-14 md:py-16 to trim vertical space
      className="bg-[#0B132B] py-14 md:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden w-full"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-blue-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading - Reduced margin bottom slightly */}
        <div className="text-center mb-10 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight capitalize">
            Real Stories, Real Impact, Real Growth
          </h2>
          <div className="w-16 h-1 bg-orange-500 mx-auto mt-3 rounded-full" />
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => (cardsRef.current[index] = el)}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              // Keeps the 4px white border and long height layout intact
              className="group relative rounded-2xl overflow-hidden bg-slate-900 border-4 border-white transition-all duration-500 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)] flex flex-col aspect-[4/5.5] w-full"
            >
              
              {/* ================= VIDEO / IMAGE CONTAINER ================= */}
              <div className="absolute inset-0 w-full h-full">
                <video
                  src={item.videoUrl}
                  poster={item.image}
                  muted
                  playsInline
                  loop
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90 group-hover:from-slate-950 group-hover:via-slate-950/60 transition-all duration-300" />
              </div>

              {/* ================= CONTENT OVERLAY ================= */}
              <div className="relative mt-auto p-5 md:p-6 flex flex-col items-start space-y-3.5 z-10 w-full">
                
                {/* Floating Action Play Button */}
                <a 
                  href={item.youtubeUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  data-lity
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-white text-slate-900 shadow-xl transform transition-all duration-300 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white"
                >
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </a>

                {/* Info Header */}
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">
                    {item.name}
                  </h3>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mt-0.5">
                    {item.role}
                  </span>
                </div>

                {/* Clickable Question Link */}
                <p className="text-xs md:text-sm font-medium text-orange-400 transition-colors duration-300 hover:text-orange-300">
                  <a href={item.youtubeUrl} target="_blank" rel="noopener noreferrer" data-lity className="hover:underline line-clamp-2">
                    {item.question}
                  </a>
                </p>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
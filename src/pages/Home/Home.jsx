import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Code, Wallet, Users, Lightbulb, Award, School, 
  Trophy, Heart, Compass, Laptop, Globe, LineChart,
  ArrowRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: Code, title: "Coding Curriculum", desc: "10+ International Coders" },
  { icon: Wallet, title: "Financial Literacy", desc: "Weekly Finance Classes" },
  { icon: Users, title: "Parenting Awareness", desc: "50+ Parenting Webinars" },
  { icon: Lightbulb, title: "Entrepreneurship Curriculum", desc: "3 Startups from Euro" },
  { icon: Award, title: "Exceptional Academics", desc: "CBSE State Topper" },
  { icon: School, title: "Finland Model Preschool", desc: "World's Best Education Model" },
  { icon: Trophy, title: "National Level Sports Training", desc: "120+ National Gold Medals" },
  { icon: Heart, title: "Counselling Psychologists", desc: "2 Full-Time Psychologists" },
  { icon: Compass, title: "Career Counselling", desc: "Personalized career roadmap" },
  { icon: Laptop, title: "Online Skill Classes", desc: "Career-focused skill training" },
  { icon: Globe, title: "Foreign Universities", desc: "Global admissions guidance" },
  { icon: LineChart, title: "Growth Assessment", desc: "Comprehensive student insights" },
];

export default function Home() {
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const mainBtnRef = useRef(null);

  useEffect(() => {
    const cards = containerRef.current.querySelectorAll('.pro-feature-card');
    const headerElements = headerRef.current.children;

    // 1. Futuristic Header Entrance
    gsap.fromTo(headerElements,
      { opacity: 0, y: -40, rotateX: -15 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      }
    );

    // 2. Row-Wise Stack Rise Animation
    gsap.fromTo(cards, 
      { 
        opacity: 0, 
        y: 160,              
        rotateX: 20,         
        scale: 0.94,         
        transformPerspective: 1200
      },
      { 
        opacity: 1, 
        y: 0, 
        rotateX: 0,    
        scale: 1,
        stagger: {
          amount: 0.5,       
          grid: "auto",      
          from: "start"      
        },
        ease: 'power3.out',  
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',   
          end: 'bottom 40%',  
          scrub: 1.5,         
        }
      }
    );

    // 3. Center Main Button Entrance Animation
    gsap.fromTo(mainBtnRef.current,
      { opacity: 0, y: 40, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: mainBtnRef.current,
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      }
    );

    // 4. Setup Individual 3D Hover Timelines for Cards
    cards.forEach((card) => {
      const iconContainer = card.querySelector('.icon-container');
      const textContainer = card.querySelector('.text-container');
      const title = card.querySelector('.card-title');
      const desc = card.querySelector('.card-desc');
      
      gsap.set(card, { transformPerspective: 1000 });
      gsap.set(textContainer, { yPercent: 0, y: 0 });

      const hoverTl = gsap.timeline({ 
        paused: true, 
        defaults: { duration: 0.5, ease: 'expo.out' } 
      });
      
      hoverTl.to(card, { 
        z: 40,        
        rotateY: 3,   
        scale: 1.04,
        boxShadow: "0 35px 70px -15px rgba(234, 88, 12, 0.2), 0 20px 40px -12px rgba(0, 0, 0, 0.04)",
        borderColor: 'rgba(234, 88, 12, 0.35)',
      })
      .to(iconContainer, { 
        scale: 6,
        xPercent: -50,
        yPercent: -50,
        top: '50%',
        left: '50%',
        opacity: 0.03,
        z: 0,
        backgroundColor: 'transparent',
        borderColor: 'transparent'
      }, "-=0.5")
      .to(textContainer, {
        top: '50%',
        yPercent: -50,
        z: 45
      }, "-=0.5")
      .to(title, { color: '#ea580c' }, "-=0.5")
      .to(desc, { color: '#0f172a' }, "-=0.5");

      card.__hoverTimeline = hoverTl;
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      cards.forEach((card) => {
        if (card.__hoverTimeline) card.__hoverTimeline.kill();
      });
    };
  }, []);

  const handleMouseEnter = (e) => {
    e.currentTarget.__hoverTimeline?.play();
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.__hoverTimeline?.reverse();
  };

  return (
    <div className="w-full font-sans overflow-hidden min-h-screen flex flex-col">
      
      {/* SECTION 1: Premium Dark Header Area */}
      <section className="bg-[#090d1a] pt-32 pb-52 px-4 sm:px-6 lg:px-8 flex flex-col items-center relative z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-500/10 blur-[130px] rounded-full pointer-events-none" />

        <div ref={headerRef} className="text-center max-w-4xl space-y-8 relative z-10" style={{ perspective: '1000px' }}>
          <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1] bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-orange-500">
            What Makes Us The First Futuristic School
          </h2>
          <p className="text-white text-xl md:text-2xl font-normal max-w-3xl mx-auto opacity-95">
            At Euro International School, we aim to prepare your child for the future.
          </p>
          <div className="inline-block pt-2">
            <p className="text-orange-500 text-xl md:text-2xl border-t-2 border-orange-500/30 pt-6 font-bold tracking-wide px-8">
              Is your child's current school preparing them for tomorrow?
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Clean, Professional Light Grid Area (Pearl White BG) */}
      <section className="bg-[#F3F2ED] pb-32 px-4 sm:px-6 lg:px-8 flex flex-col items-center relative z-20 flex-1">
        
        <div className="absolute top-0 left-0 w-full h-24 bg-[#090d1a] clip-path-skew origin-top-left -translate-y-px pointer-events-none" 
             style={{ clipPath: 'polygon(0 0, 100% 0, 100% 40%, 0 100%)' }} />

        {/* Cards Grid Container */}
        <div className="max-w-7xl w-full -mt-24 relative z-30 flex flex-col items-center">
          <div 
            ref={containerRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full"
            style={{ perspective: '2000px', transformStyle: 'preserve-3d' }}
          >
            {features.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="pro-feature-card bg-white border border-slate-200/60 rounded-xl p-8 flex flex-col items-center text-center shadow-[0_10px_30px_-10px_rgba(0,0,0,0.04)] cursor-pointer h-80 relative overflow-hidden transition-colors duration-500 will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Top Section: Icon container */}
                  <div className="icon-container absolute top-8 left-1/2 -translate-x-1/2 flex items-center justify-center p-5 rounded-xl bg-slate-50 w-20 h-20 border border-slate-100 transition-all duration-500 z-0 pointer-events-none" style={{ transformStyle: 'preserve-3d' }}>
                    <IconComponent className="w-10 h-10 text-orange-500" />
                  </div>

                  {/* Bottom Section: Text layout */}
                  <div className="text-container absolute bottom-8 left-0 right-0 px-6 flex flex-col items-center w-full z-10 pointer-events-none transition-all duration-500" style={{ transformStyle: 'preserve-3d' }}>
                    <h3 className="card-title font-bold text-xl tracking-tight text-slate-800 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="card-desc text-slate-500 text-sm font-normal mt-3 leading-relaxed opacity-90 px-2 transition-all duration-300">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Centralized Global "Learn More" Button */}
          <div className="mt-16 w-full flex justify-center">
            <button 
              ref={mainBtnRef}
              className="group flex items-center gap-3 bg-gradient-to-r from-orange-600 to-amber-500 text-white font-bold text-lg px-10 py-4 rounded-xl shadow-[0_15px_30px_-10px_rgba(234,88,12,0.4)] hover:shadow-[0_20px_40px_-8px_rgba(234,88,12,0.5)] border border-orange-500/20 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <span>Explore Full Curriculum</span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
          </div>

        </div>
      </section>
    </div>
  );
}
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Calendar, Bus, Users, GraduationCap, ArrowUpRight 
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// 1. School Legacy Stats Data (Target values separated for GSAP counting)
const stats = [
  { icon: Calendar, targetValue: 22, suffix: "+", label: "Years of Legacy" },
  { icon: Bus, targetValue: 50, suffix: "+", label: "Modern Buses Fleet" },
  { icon: GraduationCap, targetValue: 1.16, suffix: "", isRatio: true, label: "Teacher Student Ratio" },
  { icon: Users, targetValue: 150, suffix: "+", label: "Expert Teachers" },
  { icon: Users, targetValue: 2400, suffix: "+", label: "Happy Students" },
];

// 2. 5 Images Data with custom blur colors and rise-up text
const galleryImages = [
  { 
    url: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800", 
    title: "Global Admissions",
    info: "Securing seats in top Ivy League & international universities with 100% global assistance.",
    glowColor: "rgba(37, 99, 235, 0.35)"
  },
  { 
    url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800", 
    title: "Coding Hackathons",
    info: "Students building real-world software and winning international technical symposiums.",
    glowColor: "rgba(147, 51, 234, 0.35)"
  },
  { 
    url: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=800", 
    title: "Academic Excellence",
    info: "Breaking local board records year after year with state and district toppers.",
    glowColor: "rgba(234, 88, 12, 0.35)"
  },
  { 
    url: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800", 
    title: "Sports Triumphs",
    info: "Dominating national tournaments with over 120+ Gold Medals under Olympic coaches.",
    glowColor: "rgba(5, 150, 105, 0.35)"
  },
  { 
    url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800", 
    title: "Alumni Startups",
    info: "Nurturing modern student entrepreneurs to pitch, build prototypes, and scale businesses.",
    glowColor: "rgba(8, 145, 178, 0.35)"
  },
];

export default function StudentSuccess() {
  const sectionRef = useRef(null);
  const statsContainerRef = useRef(null);
  const galleryRef = useRef(null);

  useEffect(() => {
    const reveals = sectionRef.current.querySelectorAll('.success-reveal');
    const statItems = statsContainerRef.current.children;

    // 1. Text Header Fade-in (Increased Impact)
    gsap.fromTo(reveals,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        }
      }
    );

    // 2. Dynamic Numbers GSAP Counter Animation
    stats.forEach((stat, idx) => {
      const targetElement = sectionRef.current.querySelector(`.counter-number-${idx}`);
      if (!targetElement) return;

      const counterObject = { value: 0 };
      
      gsap.to(counterObject, {
        value: stat.targetValue,
        duration: 2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: statsContainerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        onUpdate: () => {
          if (stat.isRatio) {
            // Logic to correctly render "1:16" dynamic step
            const currentRatioTarget = Math.round(counterObject.value * 16);
            targetElement.innerText = `1:${currentRatioTarget < 1 ? 1 : currentRatioTarget}`;
          } else {
            targetElement.innerText = Math.floor(counterObject.value);
          }
        }
      });
    });

    // 3. Bottom Stats Row Entrance
    gsap.fromTo(statItems,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: statsContainerRef.current,
          start: 'top 90%',
        }
      }
    );
  }, []);

  // 4. GSAP Interactive Image Stretch & Text Rise Handler
  const handleImageHover = (index) => {
    const items = galleryRef.current.querySelectorAll('.gallery-item');
    
    items.forEach((item, i) => {
      const isHovered = i === index;
      
      gsap.to(item, {
        flexGrow: isHovered ? 4.5 : 0.8,
        duration: 0.7,
        ease: 'expo.out',
        overwrite: 'auto'
      });

      gsap.to(item.querySelector('.gallery-img'), {
        filter: isHovered ? 'blur(5px)' : 'blur(0px)',
        scale: isHovered ? 1.12 : 1.02,
        duration: 0.7,
        ease: 'power2.out'
      });

      gsap.to(item.querySelector('.color-glow-overlay'), {
        opacity: isHovered ? 1 : 0,
        duration: 0.5
      });

      gsap.to(item.querySelector('.img-overlay'), {
        opacity: isHovered ? 0.25 : 0.55,
        duration: 0.5
      });

      const textBlock = item.querySelector('.text-rise-block');
      const infoText = item.querySelector('.info-text-reveal');

      gsap.to(textBlock, {
        y: isHovered ? -15 : 0,
        duration: 0.6,
        ease: 'power3.out'
      });

      gsap.to(infoText, {
        opacity: isHovered ? 1 : 0,
        y: isHovered ? 0 : 15,
        height: isHovered ? 'auto' : 0,
        marginTop: isHovered ? 8 : 0,
        duration: 0.6,
        ease: 'power3.out'
      });
    });
  };

  const handleImageLeave = () => {
    const items = galleryRef.current.querySelectorAll('.gallery-item');
    
    items.forEach((item) => {
      gsap.to(item, {
        flexGrow: 1.5,
        duration: 0.7,
        ease: 'expo.out',
        overwrite: 'auto'
      });

      gsap.to(item.querySelector('.gallery-img'), {
        filter: 'blur(0px)',
        scale: 1.05,
        duration: 0.7
      });

      gsap.to(item.querySelector('.color-glow-overlay'), { opacity: 0, duration: 0.5 });
      gsap.to(item.querySelector('.img-overlay'), { opacity: 0.45, duration: 0.5 });
      gsap.to(item.querySelector('.text-rise-block'), { y: 0, duration: 0.5 });
      
      gsap.to(item.querySelector('.info-text-reveal'), {
        opacity: 0,
        y: 15,
        height: 0,
        marginTop: 0,
        duration: 0.5
      });
    });
  };

  return (
    <section 
      ref={sectionRef} 
      className="bg-white py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden w-full"
    >
      {/* Background Soft Gradients */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-orange-500/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-blue-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-24">
        
        {/* ================= INCREASED HERO TITLE TEXT ================= */}
        <div className="text-center max-w-4xl mx-auto space-y-5">
          <span className="success-reveal inline-block text-orange-600 font-bold text-xs tracking-widest uppercase bg-orange-50 px-4 py-1.5 rounded-full border border-orange-100">
            Our Legacy & Triumphs
          </span>
          <h2 className="success-reveal text-5xl md:text-7xl font-black tracking-tight text-slate-900 leading-none">
            Our Students Are Achieving Success In Every Field
          </h2>
          <p className="success-reveal text-slate-500 text-lg md:text-xl font-normal max-w-2xl mx-auto pt-2">
            Empowering minds, breaking records, and paving elite global pathways from day one.
          </p>
        </div>

        {/* ================= 5-IMAGES ADVANCED ACCORDION GALLERY ================= */}
        <div 
          ref={galleryRef}
          onMouseLeave={handleImageLeave}
          className="w-full h-[450px] md:h-[550px] flex gap-3 overflow-hidden rounded-2xl bg-slate-950 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)]"
        >
          {galleryImages.map((img, idx) => (
            <div
              key={idx}
              onMouseEnter={() => handleImageHover(idx)}
              className="gallery-item relative flex-1 min-w-[70px] h-full rounded-xl overflow-hidden cursor-pointer will-change-[flex-grow,transform]"
              style={{ flexGrow: 1.5 }}
            >
              {/* Main Image */}
              <img 
                src={img.url} 
                alt={img.title}
                className="gallery-img absolute inset-0 w-full h-full object-cover origin-center scale-105 will-change-[filter,transform]"
              />
              
              {/* Blur Color Tint Overlay */}
              <div 
                className="color-glow-overlay absolute inset-0 opacity-0 transition-opacity mix-blend-multiply pointer-events-none" 
                style={{ backgroundColor: img.glowColor }}
              />

              {/* Gradient Dark Overlay */}
              <div className="img-overlay absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent opacity-45 transition-opacity duration-500" />
              
              {/* Content Box (Rise Up Effect) */}
              <div className="absolute bottom-10 left-6 right-6 z-10 pointer-events-none">
                <div className="text-rise-block transform will-change-transform flex flex-col items-start">
                  
                  <div className="flex items-center gap-2">
                    <h4 className="text-white font-bold text-xl md:text-3xl tracking-tight drop-shadow-sm whitespace-nowrap">
                      {img.title}
                    </h4>
                    <ArrowUpRight className="w-5 h-5 text-white/60 hidden md:block" />
                  </div>

                  <p className="info-text-reveal text-white/90 text-sm font-normal leading-relaxed overflow-hidden opacity-0 h-0 will-change-[opacity,transform,height]">
                    {img.info}
                  </p>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ================= DYNAMIC GSAP COUNTER STATS BAR ================= */}
        <div className="border-t border-slate-100 pt-20">
          <div 
            ref={statsContainerRef}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-4 w-full text-center"
          >
            {stats.map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <div 
                  key={idx} 
                  className="flex flex-col items-center justify-center p-4 rounded-2xl hover:bg-slate-50 transition-colors duration-300 group"
                >
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-4 text-slate-400 group-hover:text-orange-600 group-hover:bg-orange-50 transition-all duration-300">
                    <StatIcon className="w-5 h-5" />
                  </div>
                  
                  {/* Dynamic Target Number Wrapper */}
                  <div className="text-5xl lg:text-6xl font-black text-slate-900 tracking-tight flex items-center justify-center group-hover:text-orange-600 transition-colors duration-300">
                    <span className={`counter-number-${idx}`}>0</span>
                    <span>{stat.suffix}</span>
                  </div>

                  <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mt-3 group-hover:text-slate-600 transition-colors duration-300">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
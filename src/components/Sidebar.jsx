import React, { useState, useEffect } from 'react';

export default function Sidebar() {
  // स्लाइड डेटा एरे (प्रबंधन में आसान)
  const slides = [
    {
      id: 1,
      desktopImg: "data:image/jpeg;base64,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",
      mobileImg: "images/slider/md/slider01.jpg",
      title: "First Futuristic CBSE School"
    },
    {
      id: 2,
      desktopImg: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC60x4YEbOuKbuWHHn6jqGoQS8QaeZZSIV0Q&s",
      mobileImg: "images/slider/xxl/slider02.jpg",
      title: "" // इसमें टाइटल नहीं था आपके पुराने कोड में
    },
    {
      id: 3,
      desktopImg: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKICo8brInSZzelm_TOwAsM1Otu9pEK-6myw&s",
      mobileImg: "images/slider/md/slider03.jpg",
      title: "First Futuristic CBSE School"
    },
    {
      id: 4,
      desktopImg: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCStLj4ng0X-pc1_9iY54QLbVnhA8cdXugVg&s",
      mobileImg: "images/slider/md/slider04.jpg",
      title: "First Futuristic CBSE School"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // ऑटोप्ले फ़ंक्शन (बिना थमे स्लाइड चेंज करने के लिए)
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000); // हर 5 सेकंड में स्लाइड बदलेगी
    return () => clearInterval(timer);
  }, [currentSlide]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full h-[60vh] md:h-[80vh] lg:h-screen bg-slate-950 overflow-hidden group/carousel">
      
      {/* 1. कैरोसेल स्लाइड्स (Fade एलीवेशन के साथ) */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* रिस्पॉन्सिव इमेजेस (पिक्चर टैग की जगह Tailwind स्क्रीन विथ से हैंडल) */}
            <img
              src={slide.mobileImg}
              srcSet={`${slide.desktopImg} 768w`}
              sizes="(min-width: 768px) 100vw, 100vw"
              alt={slide.title || "School Slider"}
              className="w-full h-full object-cover object-center"
            />

            {/* डार्क ओवरले - ताकि टेक्स्ट साफ़ दिखे */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent" />

            {/* कैरोसेल कैप्शन / टेक्स्ट केंटेंट */}
            {/* केवल तभी दिखाएगा जब स्लाइड का टाइटल खाली न हो */}
            <div className="absolute inset-x-0 bottom-0 md:bottom-20 z-20 max-w-7xl mx-auto px-6 py-12 flex flex-col justify-end text-left">
              {slide.title && (
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-wide drop-shadow-md mb-4 md:mb-6 animate-fade-in-up">
                  {slide.title}
                </h1>
              )}

              {/* कॉल बटन और सोशल लिंक्स का रो (Row) */}
              <div className="flex flex-col md:flex-row md:items-center gap-5 mt-2">
                
                {/* प्रीमियम कॉल सपोर्ट बटन */}
                <a
                  href="tel:+917009270097"
                  className="inline-flex items-center justify-center gap-3 bg-amber-600 border border-amber-500 hover:border-amber-400 text-white px-6 py-3 rounded-xl font-bold text-sm w-full sm:w-auto tracking-wide hover:tracking-widest active:scale-95 transition-all duration-300 ease-out shadow-lg shadow-amber-950/40"
                >
                  <svg className="w-4 h-4 fill-current text-amber-100" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.95z"/>
                  </svg>
                  <span>Call Now: +91 70092 70097</span>
                </a>

                {/* प्रीमियम तैरते हुए सोशल मीडिया लिंक्स */}
                <div className="flex items-center gap-3">
                  {/* फेसबुक */}
                  <a
                    href="https://www.facebook.com/EuroIntSchool"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/60 text-slate-200 hover:text-blue-500 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </a>

                  {/* इंस्टाग्राम */}
                  <a
                    href="https://www.instagram.com/eurointschool/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/60 text-slate-200 hover:text-pink-500 hover:border-pink-500/50 hover:bg-pink-500/10 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                    </svg>
                  </a>

                  {/* व्हाट्सएप */}
                  <a
                    href="https://api.whatsapp.com/send?phone=917009270097"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-700/60 text-slate-200 hover:text-green-500 hover:border-green-500/50 hover:bg-green-500/10 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.457L0 24zm6.59-4.846c1.66.986 3.288 1.447 4.805 1.448 5.422 0 9.835-4.411 9.838-9.843.002-2.63-1.022-5.101-2.884-6.966a9.789 9.789 0 00-6.953-2.875c-5.424 0-9.838 4.412-9.842 9.844-.001 1.63.457 3.22 1.326 4.615l-.979 3.573 3.689-.966zm11.51-5.155c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.174.2-.298.3-.497.099-.198.05-.371-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                    </svg>
                  </a>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 2. लेफ्ट नेविगेशन एरो (Arrow-Left Button) */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-12 h-12 rounded-xl bg-slate-900/40 backdrop-blur-md border border-slate-800 text-white opacity-0 group-hover/carousel:opacity-100 hover:bg-amber-500 hover:text-slate-950 hover:border-transparent transition-all duration-300 pointer-events-auto"
        aria-label="Previous Slide"
      >
        <svg className="w-5 h-5 fill-none stroke-currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
      </button>

      {/* 3. राइट नेविगेशन एरो (Arrow-Right Button) */}
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-12 h-12 rounded-xl bg-slate-900/40 backdrop-blur-md border border-slate-800 text-white opacity-0 group-hover/carousel:opacity-100 hover:bg-amber-500 hover:text-slate-950 hover:border-transparent transition-all duration-300 pointer-events-auto"
        aria-label="Next Slide"
      >
        <svg className="w-5 h-5 fill-none stroke-currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </button>

      {/* 4. बॉटम इंडिकेटर डॉट्स (स्लाइड की लोकेशन देखने के लिए) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === currentSlide ? "w-6 bg-amber-500" : "w-2 bg-slate-500/60"
            }`}
          />
        ))}
      </div>

    </div>
  );
}
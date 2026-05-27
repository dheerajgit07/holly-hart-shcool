import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';

export default function AwardsSection() {
  const awards = [
    {
      id: 1,
      title: "Rajiv Gandhi Innovation Award by Government of Rajasthan",
      image: "https://images.pexels.com/photos/7005693/pexels-photo-7005693.jpeg?auto=compress&cs=tinysrgb&w=1000",
      alt: "Rajiv Gandhi Innovation Award"
    },
    {
      id: 2,
      title: "Best School in North India by Education Today",
      image: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=1000",
      alt: "Best School in North India"
    },
    {
      id: 3,
      title: "Best Futuristic School in Rajasthan by EW India",
      image: "https://images.pexels.com/photos/301920/pexels-photo-301920.jpeg?auto=compress&cs=tinysrgb&w=1000",
      alt: "Best Futuristic School"
    }
  ];

  return (
    <section className="bg-[#F8F9FA] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-200 relative overflow-hidden w-full">
      
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight capitalize">
            Awards &amp; Achievements
          </h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="relative px-2 md:px-12">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={40}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
            }}
            navigation={{
              nextEl: '.custom-swiper-next',
              prevEl: '.custom-swiper-prev',
            }}
            className="w-full"
          >
            {awards.map((award) => (
              <SwiperSlide key={award.id}>
                <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-12 shadow-[0_25px_60px_-25px_rgba(15,23,42,0.12)] transition-all duration-300">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                    
                    <div className="order-2 md:order-1 text-center md:text-left space-y-4">
                      <span className="text-orange-600 font-bold text-xs tracking-widest uppercase bg-orange-50 px-3 py-1 rounded-md border border-orange-100">
                        Proud Achievement
                      </span>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-800 leading-tight pt-2">
                        {award.title}
                      </h3>
                    </div>

                    <div className="order-1 md:order-2">
                      <div className="overflow-hidden rounded-2xl shadow-md bg-slate-50 aspect-[4/3] w-full border border-slate-200/60">
                        <img 
                          src={award.image} 
                          alt={award.alt} 
                          className="w-full h-full object-cover transform hover:scale-103 transition-transform duration-700"
                          loading="eager"
                          onError={(e) => {
                            e.target.src = "https://images.pexels.com/photos/2847648/pexels-photo-2847648.jpeg?auto=compress&cs=tinysrgb&w=800";
                          }}
                        />
                      </div>
                    </div>

                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <button className="custom-swiper-prev absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white text-slate-800 shadow-lg border border-slate-200 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 hidden md:flex">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button className="custom-swiper-next absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white text-slate-800 shadow-lg border border-slate-200 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 hidden md:flex">
            <ChevronRight className="w-6 h-6" />
          </button>

        </div>
      </div>
    </section>
  );
}
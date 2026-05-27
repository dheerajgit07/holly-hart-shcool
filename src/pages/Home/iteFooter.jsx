import React from 'react';

export default function SiteFooter() {
  return (
    <footer className="py-16 bg-slate-950 text-white border-t border-slate-900">
      <div className="container mx-auto px-4">
        
        {/* Row Layout: Logo - Text - Socials */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* 1. Logo */}
          <a href="/" className="flex-shrink-0">
            <img 
              src="https://eurointernationalschool.in/images/logos/logo-white-orange-340.png" 
              alt="Euro International School Logo" 
              className="w-40 h-auto"
            />
          </a>

          {/* 2. Text */}
          <p className="text-slate-400 text-sm md:text-base max-w-lg text-center md:text-left">
            At Euro International School, we focus on all the skills your child needs for the future. 
            Is your child's current school preparing them for tomorrow?
          </p>

          {/* 3. Social Media Icons */}
          <div className="flex gap-4 flex-shrink-0">
            <a href="https://www.facebook.com/EuroIntSchool" target="_blank" rel="noreferrer" 
               className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-900 hover:bg-orange-500 transition-all text-white">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="https://www.instagram.com/eurointschool/" target="_blank" rel="noreferrer" 
               className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-900 hover:bg-orange-500 transition-all text-white">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="https://api.whatsapp.com/send?phone=917009270097" target="_blank" rel="noreferrer" 
               className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-900 hover:bg-orange-500 transition-all text-white">
              <i className="fa-brands fa-whatsapp"></i>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
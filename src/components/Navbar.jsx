import React, { useState, useEffect } from 'react';

// ==========================================
// 1. BRAND LOGO COMPONENT
// ==========================================
function SchoolLogo() {
  return (
    <div className="flex items-center gap-3 select-none text-left">
      <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-orange-500/20">
        <svg 
          className="w-6 h-6 text-slate-950" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
        </svg>
        <span className="absolute top-1 right-1 flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-200"></span>
        </span>
      </div>
      <div className="flex flex-col justify-center leading-tight">
        <span className="text-base font-extrabold tracking-wide uppercase text-white">
          Holly Heart
        </span>
        <span className="text-[11px] font-semibold tracking-widest uppercase text-amber-500">
          Global School
        </span>
      </div>
    </div>
  );
}

// ==========================================
// 2. REUSABLE SOCIAL MEDIA ICON LINKS COMPONENT
// ==========================================
function SocialLinks() {
  return (
    <div className="flex items-center justify-center gap-4 mt-3">
      {/* WhatsApp Link */}
      <a 
        href="https://wa.me/917009270097" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-green-400 hover:border-green-500/30 hover:bg-green-500/5 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(34,197,94,0.15)]"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.457L0 24zm6.59-4.846c1.66.986 3.288 1.447 4.805 1.448 5.422 0 9.835-4.411 9.838-9.843.002-2.63-1.022-5.101-2.884-6.966a9.789 9.789 0 00-6.953-2.875c-5.424 0-9.838 4.412-9.842 9.844-.001 1.63.457 3.22 1.326 4.615l-.979 3.573 3.689-.966zm11.51-5.155c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.174.2-.298.3-.497.099-.198.05-.371-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
        </svg>
      </a>

      {/* Instagram Link */}
      <a 
        href="https://instagram.com" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Follow us on Instagram"
        className="flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-pink-400 hover:border-pink-500/30 hover:bg-pink-500/5 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(244,114,182,0.15)]"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      </a>

      {/* Facebook Link */}
      <a 
        href="https://facebook.com" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Follow us on Facebook"
        className="flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-blue-400 hover:border-blue-500/30 hover:bg-blue-500/5 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(59,130,246,0.15)]"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      </a>
    </div>
  );
}

// ==========================================
// 3. MOBILE MENU SLIDE DRAWER
// ==========================================
function MobileMenu({ isOpen, onClose }) {
  return (
    <div className={`fixed inset-0 z-50 transition-all duration-300 ${isOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}>
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />
      <div className={`absolute top-0 right-0 h-full w-80 bg-slate-900/95 border-l border-slate-800/80 p-6 flex flex-col justify-between transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        <div className="overflow-y-auto max-h-[75vh] pr-1">
          <div className="flex items-center justify-between mb-6">
            <span className="font-bold text-amber-500 tracking-widest uppercase text-[11px]">Menu Navigation</span>
            <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl bg-transparent border-none cursor-pointer outline-none">&times;</button>
          </div>
          
          <ul className="flex flex-col gap-4 text-base font-medium text-slate-200 border-b border-slate-800 pb-4 mb-4">
            <li><a href="/about-eis" onClick={onClose} className="hover:text-amber-500 transition-colors block py-1">About EIS</a></li>
            <li><a href="academics-euro-international-school" onClick={onClose} className="hover:text-amber-500 transition-colors block py-1">Academics</a></li>
            <li><a href="admissions-euro-international-school" onClick={onClose} className="hover:text-amber-500 transition-colors block py-1">Admissions</a></li>
            <li><a href="admissions-euro-international-school#fee_structure" onClick={onClose} className="hover:text-amber-500 transition-colors block py-1">Fee Structure</a></li>
            <li><a href="/social-initiatives" onClick={onClose} className="hover:text-amber-500 transition-colors block py-1">Social Initiatives</a></li>
            <li><a href="/careers" onClick={onClose} className="hover:text-amber-500 transition-colors block py-1">Careers</a></li>
            <li><a href="/contact" onClick={onClose} className="hover:text-amber-500 transition-colors block py-1">Contact Us</a></li>
          </ul>

          <div className="space-y-2 text-sm text-slate-400 pl-1">
            <a href="/mandatory-disclosures" onClick={onClose} className="block hover:text-white transition-colors">Mandatory Disclosures</a>
            <a href="/transfer-certificate" onClick={onClose} className="block hover:text-white transition-colors">Transfer Certificate</a>
            <a href="/gallery" onClick={onClose} className="block hover:text-white transition-colors">Gallery</a>
            <a href="/blogs" onClick={onClose} className="block hover:text-white transition-colors">Blogs</a>
          </div>
        </div>

        {/* Footer Support Segment */}
        <div className="border-t border-slate-800 pt-4 mt-auto space-y-4">
          <a 
            href="tel:+917009270097" 
            className="flex items-center justify-center gap-2.5 w-full bg-amber-500 text-slate-950 py-2.5 rounded-xl font-bold hover:bg-amber-400 transition-all duration-200 shadow-md active:scale-[0.98] select-none"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M20 15.5c-1.2 0-2.4-.2-3.6-.6-.3-.1-.7 0-1 .2l-2.2 2.2c-2.8-1.4-5.1-3.8-6.6-6.6l2.2-2.2c.3-.3.4-.7.2-1-.3-1.1-.5-2.3-.5-3.5 0-.6-.4-1-1-1H4c-.6 0-1 .4-1 1 0 9.4 7.6 17 17 17 .6 0 1-.4 1-1v-3.5c0-.6-.4-1-1-1z"/></svg>
            <span>Call +91 70092 70097</span>
          </a>
          
          <div className="space-y-1">
            <div className="text-center text-[10px] text-slate-500 uppercase font-bold tracking-widest">
              Connect With Us
            </div>
            <SocialLinks />
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. DESKTOP FULL-PAGE OFF-CANVAS OVERLAY
// ==========================================
function OffCanvasMenu({ isOpen, onClose }) {
  return (
    <div className={`fixed inset-0 z-50 transition-all duration-500 ${isOpen ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'}`}>
      <div className="absolute inset-0 bg-slate-950/98 backdrop-blur-xl" onClick={onClose} />
      
      <div className={`absolute inset-0 h-full w-full p-6 md:p-12 lg:p-14 flex flex-col justify-between transition-all duration-500 ease-out transform ${isOpen ? 'translate-y-0 scale-100' : '-translate-y-4 scale-95'}`}>
        
        {/* Top Navbar Header Row */}
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between border-b border-slate-800/80 pb-5">
          <div className="opacity-95">
            <SchoolLogo />
          </div>
          <button 
            onClick={onClose} 
            className="flex items-center gap-2 group text-slate-400 hover:text-white font-semibold text-xs tracking-widest uppercase transition-colors bg-transparent border-none cursor-pointer outline-none"
          >
            <span>Close Dashboard</span>
            <span className="text-2xl font-light group-hover:rotate-90 transition-transform duration-300 leading-none">&times;</span>
          </button>
        </div>

        {/* Central Nav Menu Body */}
        <div className="max-w-7xl w-full mx-auto my-auto py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-y-auto max-h-[65vh] pr-2">
          
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-5">
              {/* About EIS Dropdown */}
              <div className="group border-b border-slate-800/40 pb-3">
                <a href="/about-eis" onClick={onClose} className="text-xl font-bold text-slate-100 group-hover:text-amber-500 transition-colors block mb-1.5 tracking-wide">
                  About EIS &rarr;
                </a>
                <div className="max-h-0 opacity-0 group-hover:max-h-60 group-hover:opacity-100 transition-all duration-500 ease-in-out overflow-hidden space-y-1.5 pl-2 border-l border-amber-500/30">
                  <a href="/about-eis/overview" onClick={onClose} className="block text-sm text-slate-400 hover:text-white transition-colors py-0.5">Overview</a>
                  <a href="/about-eis/vision-mission" onClick={onClose} className="block text-sm text-slate-400 hover:text-white transition-colors py-0.5">Vision & Mission</a>
                  <a href="/about-eis/directors-message" onClick={onClose} className="block text-sm text-slate-400 hover:text-white transition-colors py-0.5">The Director's Message</a>
                  <a href="/about-eis/principals-message" onClick={onClose} className="block text-sm text-slate-400 hover:text-white transition-colors py-0.5">The Principal's Message</a>
                  <a href="/about-eis/history" onClick={onClose} className="block text-sm text-slate-400 hover:text-white transition-colors py-0.5">History of EIS</a>
                </div>
              </div>

              {/* Academics Dropdown */}
              <div className="group border-b border-slate-800/40 pb-3">
                <a href="academics-euro-international-school" onClick={onClose} className="text-xl font-bold text-slate-100 group-hover:text-amber-500 transition-colors block mb-1.5 tracking-wide">
                  Academics &rarr;
                </a>
                <div className="max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-500 ease-in-out overflow-hidden space-y-1.5 pl-2 border-l border-amber-500/30">
                  <a href="/academics/curriculum" onClick={onClose} className="block text-sm text-slate-400 hover:text-white transition-colors py-0.5">CBSE Curriculum Overview</a>
                  <a href="/academics/methodology" onClick={onClose} className="block text-sm text-slate-400 hover:text-white transition-colors py-0.5">Learning Methodology</a>
                  <a href="/academics/resources" onClick={onClose} className="block text-sm text-slate-400 hover:text-white transition-colors py-0.5">Smart Classrooms & Labs</a>
                </div>
              </div>

              {/* Admissions Dropdown */}
              <div className="group border-b border-slate-800/40 pb-3">
                <a href="admissions-euro-international-school" onClick={onClose} className="text-xl font-bold text-slate-100 group-hover:text-amber-500 transition-colors block mb-1.5 tracking-wide">
                  Admissions &rarr;
                </a>
                <div className="max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-500 ease-in-out overflow-hidden space-y-1.5 pl-2 border-l border-amber-500/30">
                  <a href="admissions-euro-international-school#fee_structure" onClick={onClose} className="block text-sm text-slate-400 hover:text-white transition-colors py-0.5">Fee Structure Guidelines</a>
                  <a href="/admissions/procedure" onClick={onClose} className="block text-sm text-slate-400 hover:text-white transition-colors py-0.5">Registration Process</a>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              {/* Social Initiatives */}
              <div className="group border-b border-slate-800/40 pb-3">
                <a href="/social-initiatives" onClick={onClose} className="text-xl font-bold text-slate-100 group-hover:text-amber-500 transition-colors block mb-1.5 tracking-wide">
                  Social Initiatives &rarr;
                </a>
                <div className="max-h-0 opacity-0 group-hover:max-h-32 group-hover:opacity-100 transition-all duration-500 ease-in-out overflow-hidden space-y-1.5 pl-2 border-l border-amber-500/30">
                  <a href="/social-initiatives/community" onClick={onClose} className="block text-sm text-slate-400 hover:text-white transition-colors py-0.5">Community Outreach</a>
                  <a href="/social-initiatives/eco-club" onClick={onClose} className="block text-sm text-slate-400 hover:text-white transition-colors py-0.5">Green Campus / Eco Club</a>
                </div>
              </div>

              {/* Careers */}
              <div className="group border-b border-slate-800/40 pb-3">
                <a href="/careers" onClick={onClose} className="text-xl font-bold text-slate-100 group-hover:text-amber-500 transition-colors block mb-1.5 tracking-wide">
                  Careers &rarr;
                </a>
                <div className="max-h-0 opacity-0 group-hover:max-h-32 group-hover:opacity-100 transition-all duration-500 ease-in-out overflow-hidden space-y-1.5 pl-2 border-l border-amber-500/30">
                  <a href="/careers/faculty" onClick={onClose} className="block text-sm text-slate-400 hover:text-white transition-colors py-0.5">Faculty Openings</a>
                </div>
              </div>

              {/* Contact */}
              <div className="group border-b border-slate-800/40 pb-3">
                <a href="/contact" onClick={onClose} className="text-xl font-bold text-slate-100 group-hover:text-amber-500 transition-colors block mb-1.5 tracking-wide">
                  Contact &rarr;
                </a>
                <div className="max-h-0 opacity-0 group-hover:max-h-32 group-hover:opacity-100 transition-all duration-500 ease-in-out overflow-hidden space-y-1.5 pl-2 border-l border-amber-500/30">
                  <a href="/contact#map" onClick={onClose} className="block text-sm text-slate-400 hover:text-white transition-colors py-0.5">Locate Campus on Map</a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Grid: Document Hub */}
          <div className="lg:col-span-4 flex flex-col justify-start space-y-3.5 lg:border-l lg:border-slate-800/80 lg:pl-6">
            <h4 className="text-xs font-bold text-slate-400 tracking-widest uppercase mb-1">
              Regulatory & Media Hub
            </h4>
            
            <a href="/mandatory-disclosures" onClick={onClose} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-amber-500/30 hover:bg-slate-900 text-slate-200 hover:text-amber-400 transition-all duration-200 group">
              <span className="font-semibold text-sm">Mandatory Disclosures</span>
              <span className="text-xs opacity-60 group-hover:translate-x-1 transition-transform">&rarr;</span>
            </a>
            <a href="/transfer-certificate" onClick={onClose} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-amber-500/30 hover:bg-slate-900 text-slate-200 hover:text-amber-400 transition-all duration-200 group">
              <span className="font-semibold text-sm">Transfer Certificate</span>
              <span className="text-xs opacity-60 group-hover:translate-x-1 transition-transform">&rarr;</span>
            </a>
            <a href="/gallery" onClick={onClose} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-amber-500/30 hover:bg-slate-900 text-slate-200 hover:text-amber-400 transition-all duration-200 group">
              <span className="font-semibold text-sm">Media Gallery</span>
              <span className="text-xs opacity-60 group-hover:translate-x-1 transition-transform">&rarr;</span>
            </a>
            <a href="/blogs" onClick={onClose} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-amber-500/30 hover:bg-slate-900 text-slate-200 hover:text-amber-400 transition-all duration-200 group">
              <span className="font-semibold text-sm">Blogs & Insights</span>
              <span className="text-xs opacity-60 group-hover:translate-x-1 transition-transform">&rarr;</span>
            </a>
          </div>

        </div>

        {/* Bottom Interactive Dashboard Row Component */}
        <div className="max-w-7xl w-full mx-auto border-t border-slate-800/80 pt-5 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Social Icons Stack Block */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">
              Official Social Networks
            </span>
            <SocialLinks />
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto justify-end">
            {/* Call Support Action Button */}
            <a 
              href="tel:+917009270097" 
              className="flex items-center justify-center gap-2.5 bg-amber-700 border border-amber-600 hover:border-amber-500 text-white px-6 py-2.5 rounded-xl font-bold text-sm w-full sm:w-auto tracking-wide hover:tracking-widest transition-all duration-300 ease-out active:scale-95 shadow-lg shadow-amber-950/20"
            >
              <svg className="w-4 h-4 fill-current text-amber-100" viewBox="0 0 24 24">
                <path d="M20 15.5c-1.2 0-2.4-.2-3.6-.6-.3-.1-.7 0-1 .2l-2.2 2.2c-2.8-1.4-5.1-3.8-6.6-6.6l2.2-2.2c.3-.3.4-.7.2-1-.3-1.1-.5-2.3-.5-3.5 0-.6-.4-1-1-1H4c-.6 0-1 .4-1 1 0 9.4 7.6 17 17 17 .6 0 1-.4 1-1v-3.5c0-.6-.4-1-1-1z"/>
              </svg>
              <span>Call Support</span>
            </a>
            
            {/* Admissions Glowing CTA Banner Component */}
            <div className="relative flex items-center justify-between gap-5 w-full sm:w-auto p-3 rounded-xl bg-slate-950 border border-slate-800/80 min-w-[285px] transition-all duration-500 ease-out group hover:border-amber-500/20 hover:shadow-lg hover:shadow-amber-500/[0.02] overflow-hidden">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_right,_var(--tw-gradient-stops))] from-amber-500/5 via-transparent to-transparent transition-opacity duration-500 pointer-events-none" />
              <div className="relative z-10">
                <h5 className="text-[10px] text-slate-400 uppercase font-extrabold tracking-widest mb-0.5 group-hover:text-amber-400 transition-colors duration-300">
                  Admissions 2026
                </h5>
                <p className="text-xs text-slate-300 font-medium tracking-wide group-hover:text-white transition-colors duration-300">
                  Enroll your child today
                </p>
              </div>
              <a 
                href="admissions-euro-international-school" 
                onClick={onClose} 
                className="relative z-10 flex items-center gap-1 text-xs font-extrabold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-lg transition-all duration-300 ease-out group-hover:bg-amber-500 group-hover:text-slate-950 group-hover:border-transparent active:scale-95 select-none"
              >
                <span>Apply</span>
                <span className="inline-block transform transition-transform duration-300 ease-out group-hover:translate-x-0.5">&rarr;</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

// ==========================================
// 5. TOP LEVEL HEADER NAVIGATION BAR
// ==========================================
export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isOffCanvasOpen, setIsOffCanvasOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger the background switch when user scrolls down more than 20 pixels
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <nav 
        id="navbar_top" 
        className={`fixed top-0 left-0 w-full transition-all duration-300 ease-in-out px-4 md:px-6 z-40 ${
          isScrolled 
            ? 'bg-slate-950/80 backdrop-blur-md shadow-lg border-b border-slate-900 py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <div className="flex items-center gap-4">
            <a className="block hover:opacity-90 transition-opacity" href="/">
              <SchoolLogo />
            </a>
          </div>

          <div className="hidden md:flex lg:hidden items-center">
            <a href="tel:+917009270097" className="text-sm font-semibold text-amber-500 border border-amber-500/30 px-3 py-1.5 rounded-md hover:bg-amber-500 hover:text-slate-950 transition-all">
              Call Support
            </a>
          </div>

          {/* Mobile Hamburger Layout */}
          <div className="block lg:hidden mobile-navbar-menu">
            <button 
              onClick={() => setIsMobileOpen(true)}
              className="flex flex-col items-center justify-center cursor-pointer opacity-80 hover:opacity-100 transition-opacity gap-1 bg-transparent border-none text-white outline-none"
            >
              <svg className="w-7 h-7 fill-current" viewBox="0 0 512 512">
                <g transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)" stroke="none">
                  <path d="M958 4086 c-48 -13 -61 -21 -112 -65 -103 -92 -98 -275 9 -370 82 -72 -65 -66 1705 -66 1770 0 1623 -6 1705 66 112 99 112 279 0 378 -82 72 62 66 -1685 68 -1248 1 -1585 -1 -1622 -11z"></path>
                  <path d="M958 2806 c-48 -13 -61 -21 -112 -65 -103 -92 -98 -275 9 -370 80 -70 21 -66 936 -66 l825 0 60 30 c184 94 184 356 0 450 l-60 30 -805 2 c-628 2 -816 -1 -853 -11z"></path>
                  <path d="M958 1526 c-48 -13 -61 -21 -112 -65 -103 -92 -98 -275 9 -370 82 -72 -65 -66 1705 -66 1770 0 1623 -6 1705 66 112 99 112 279 0 378 -82 72 62 66 -1685 68 -1248 1 -1585 -1 -1622 -11z"></path>
                </g>
              </svg>
              <span className="text-[10px] tracking-wider font-semibold block uppercase">More</span>
            </button>
          </div>

          {/* Desktop Core Navbar Links */}
          <div className="hidden lg:flex items-center" id="main_nav">
            <ul className="flex items-center gap-6 xl:gap-8 font-semibold text-[14px] tracking-wide">
              <li>
                <a className="text-white hover:text-amber-500 transition-colors" href="/#request_callback">
                  Request Callback
                </a>
              </li>
              <li>
                <a className="text-white hover:text-amber-500 transition-colors" href="admissions-euro-international-school">
                  Admissions
                </a>
              </li>
              <li>
                <button 
                  onClick={() => setIsOffCanvasOpen(true)}
                  className="flex items-center gap-2 bg-amber-500 text-slate-950 px-4 py-2 rounded-xl font-bold hover:bg-amber-400 transition-all border-none cursor-pointer outline-none shadow-md shadow-amber-500/10 active:scale-95"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 512 512">
                    <g transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)" stroke="none">
                      <path d="M958 4086 c-48 -13 -61 -21 -112 -65 -103 -92 -98 -275 9 -370 82 -72 -65 -66 1705 -66 1770 0 1623 -6 1705 66 112 99 112 279 0 378 -82 72 62 66 -1685 68 -1248 1 -1585 -1 -1622 -11z"></path>
                      <path d="M958 2806 c-48 -13 -61 -21 -112 -65 -103 -92 -98 -275 9 -370 80 -70 21 -66 936 -66 l825 0 60 30 c184 94 184 356 0 450 l-60 30 -805 2 c-628 2 -816 -1 -853 -11z"></path>
                      <path d="M958 1526 c-48 -13 -61 -21 -112 -65 -103 -92 -98 -275 9 -370 82 -72 -65 -66 1705 -66 1770 0 1623 -6 1705 66 112 99 112 279 0 378 -82 72 62 66 -1685 68 -1248 1 -1585 -1 -1622 -11z"></path>
                    </g>
                  </svg>
                  <span>Explore Menu</span>
                </button>
              </li>
            </ul>
          </div>

        </div>
      </nav>

      {/* Render Slideout Views */}
      <MobileMenu isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
      <OffCanvasMenu isOpen={isOffCanvasOpen} onClose={() => setIsOffCanvasOpen(false)} />
    </>
  );
}
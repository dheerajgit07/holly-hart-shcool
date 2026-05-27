import React from 'react';

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About EIS", href: "about-euro-international-school" },
    { name: "Academics", href: "academics-euro-international-school" },
    { name: "Admissions", href: "admissions-euro-international-school" },
    { name: "First Futuristic School", href: "first-futuristic-school-euro-international-school" },
    { name: "Life @ Euro", href: "life-euro-international-school" },
    { name: "Achievements", href: "achievements-euro-international-school" },
    { name: "Fee Structure", href: "admissions-euro-international-school#fee_structure" },
    { name: "Gallery", href: "photo-gallery" },
    { name: "Blogs", href: "blogs" },
    { name: "Careers", href: "careers-euro-international-school" },
    { name: "Mandatory Disclosures", href: "mandatory-disclosures" },
    { name: "Contact", href: "contact-euro-international-school" },
  ];

  return (
    <footer className="bg-black text-slate-400 pt-20 pb-10 border-t border-slate-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-16">
          
          {/* Quick Links Section */}
          <div className="md:col-span-7">
            <h4 className="text-sm font-bold tracking-widest uppercase text-orange-500 mb-8">Navigation</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="group flex items-center hover:text-orange-500 transition-all duration-300">
                    <span className="mr-3 text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity">
                      <i className="fa-solid fa-arrow-right text-xs"></i>
                    </span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="md:col-span-5 bg-slate-950/50 p-8 rounded-xl border border-slate-900">
            <h4 className="text-sm font-bold tracking-widest uppercase text-orange-500 mb-8">Reach Us</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="text-orange-500 mt-1"><i className="fa-solid fa-location-dot"></i></div>
                <div>
                  <b className="block text-white text-lg mb-1">Euro International School</b>
                  <p className="text-sm leading-relaxed text-slate-500">
                    Chandpura Chauraha, Near Todi Nagar,<br/>
                    Bajaj Gram-Sanwali, Sikar, Rajasthan
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="text-orange-500"><i className="fa-solid fa-envelope"></i></div>
                <a href="mailto:hello@eurointernationalschool.in" className="hover:text-orange-500 transition-colors">
                  hello@eurointernationalschool.in
                </a>
              </li>
              <li className="flex items-center gap-4">
                <div className="text-orange-500"><i className="fa-solid fa-phone"></i></div>
                <a href="tel:+917009270097" className="text-xl font-semibold text-white hover:text-orange-500 transition-colors">
                  +91 70092 70097
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600">
          <p>© 2026 Euro International School. All rights reserved.</p>
          <p>
            Crafted with passion by 
            <a 
              href="https://dikota1.vercel.app/" 
              target="_blank" 
              rel="noreferrer" 
              className="ml-2 font-bold text-orange-500 hover:text-white transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]"
            >
              DIKOTA
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
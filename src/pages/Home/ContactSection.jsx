import React from 'react';

export default function ContactSection() {
  const classes = [
    "PG", "Nursery", "LKG", "UKG", "1", "2", "3", "4", "5", 
    "6", "7", "8", "9", "10", "11th Commerce", "11th Science", 
    "11th Humanities", "12th Commerce", "12th Science", "12th Humanities"
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row shadow-2xl rounded-[2rem] overflow-hidden bg-white max-w-6xl mx-auto">
          
          {/* Map Side */}
          <div className="lg:w-2/3 relative h-[450px] lg:h-auto bg-slate-900">
            <iframe 
              src="https://www.google.com/maps/embed?pb=..." // Replace with actual embed link
              className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
              allowFullScreen="" 
              loading="lazy"
            />
            <div className="absolute bottom-8 left-8 bg-black/60 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <h2 className="text-white text-3xl font-black">Holly Heart School</h2>
              <p className="text-slate-300 mt-1">Sambalka, Haryana</p>
              <a href="#" className="inline-block mt-4 px-6 py-2 bg-orange-500 text-white font-bold rounded-full hover:bg-orange-600 transition-colors">
                Get Directions
              </a>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-1/3 p-8 md:p-12 bg-white">
            <h2 className="text-2xl font-black text-slate-900 mb-6">Request a Callback</h2>
            
            <form id="contactform" className="space-y-4">
              <input 
                type="text" 
                className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all" 
                placeholder="Student Name*" 
                required 
              />
              
              <select className="w-full p-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500 bg-white">
                <option value="">Select Class*</option>
                {classes.map((cls) => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>

              <input 
                type="text" 
                className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all" 
                placeholder="Phone No.*" 
                required 
              />

              <button 
                type="submit" 
                className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-orange-500 transition-all duration-300"
              >
                Submit Request
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-slate-100 text-center">
              <p className="text-slate-400 text-sm mb-2">Or call us directly</p>
              <a href="tel:+917009270097" className="text-xl font-black text-slate-900 hover:text-orange-500 transition-colors">
                +91 70092 70097
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
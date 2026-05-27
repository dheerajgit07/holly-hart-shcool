import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Home from './pages/Home/Home'
import StudentSuccess from './pages/Home/StudentSuccess'
import LeadershipMessage from './pages/Home/LeadershipMessage'
import TestimonialsVideoGrid from './pages/Home/TestimonialsVideoGrid'
import AwardsSection from './pages/Home/AwardsSection'
import FacilitiesSection from './pages/Home/FacilitiesSection'
import { Contact } from 'lucide-react'
import ContactSection from './pages/Home/ContactSection'
import FooterCTA from './pages/Home/FooterCTA'
import SiteFooter from './pages/Home/iteFooter'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
      <Navbar />
      <Sidebar />
      <Home />
      <StudentSuccess />
      <LeadershipMessage />
      <TestimonialsVideoGrid />  
      <AwardsSection />
      <FacilitiesSection />
      <ContactSection />
      <FooterCTA  />
      <SiteFooter />
      <Footer />
    </>
  )
}

export default App
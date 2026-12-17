import React from 'react'
import Navbar from './Components/Navbar'
import HeroSection from './Components/HeroSection'
import AboutSection from './Components/AboutSection'
import Stats from './Components/Stats'
import Dishes from './Components/Dishes'
import Features from './Components/Features'
import BookingProcess from './Components/BookingProcess'
import Timing from './Components/Timing'
import TestimonialSection from './Components/TestimonialSection'
import FAQ from './Components/FAQ'
import Footer from './Components/Footer'
import LenisScroll from './Components/LenisScroll'
import { DotRingCursor } from './Components/DotRingCursor'
import About from "./Pages/About";
import NewDishes from './Pages/NewDishes'
import Contact from './Pages/Contact'
import FaqData from './Pages/FaqData'
import { BrowserRouter,Routes,Route } from 'react-router-dom'




const App = () => {
  return (
    <BrowserRouter>
    <DotRingCursor/>
    <LenisScroll/>
     <Navbar/>
    

     <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <AboutSection />
              <Stats />
              <Dishes />
              <Features />
              <BookingProcess />
              <Timing />
              <TestimonialSection />
              <FAQ />
            </>
          }
       />
        <Route path="/about" element={<About />} />
        <Route path="/dishes" element={<Dishes />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Faq" element={<FaqData />} />
      </Routes>

     <Footer/>
     </BrowserRouter>
  )
}

export default App
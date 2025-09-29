import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import AboutDetails from './components/AboutDetails';
import Courses from './components/Courses';
import FreeDemo from './components/FreeDemo';
import Payment from './components/Payment';
import Testimonials from './components/Testimonials';
import AllStories from './components/AllStories';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <AboutDetails />
        <Courses />
        <FreeDemo />
        <Payment />
        <Testimonials />
        <AllStories />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
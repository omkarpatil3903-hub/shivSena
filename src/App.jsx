import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Projects from './components/Projects.jsx';
import Testimonials from './components/Testimonials.jsx';
import Social from './components/Social.jsx';
import Education from './components/Education.jsx';
import Women from './components/Women.jsx';
import Youth from './components/Youth.jsx';
import Cooperation from './components/Cooperation.jsx';
import Blog from './components/Blog.jsx';
import Future from './components/Future.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import BackToTop from './components/BackToTop.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Testimonials />
        <Social />
        <Education />
        <Women />
        <Youth />
        <Cooperation />
        <Blog />
        <Future />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

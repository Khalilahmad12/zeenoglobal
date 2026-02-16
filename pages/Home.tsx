
import React from 'react';
import Hero from '../modules/home/Hero';
import About from '../modules/home/About';
import WhyChooseUs from '../modules/home/WhyChooseUs';
import Stats from '../modules/home/Stats';
import Services from '../modules/home/Services';
import Technologies from '../modules/home/Technologies';
import Portfolio from '../modules/home/Portfolio';
import Testimonials from '../modules/home/Testimonials';
import Contact from '../modules/home/Contact';

const Home: React.FC = () => {
  return (
    <>
      <section id="home">
        <Hero />
      </section>
      
      <section id="about" className="py-20 lg:py-32">
        <About />
        <div className="mt-16 lg:mt-24">
          <Stats />
        </div>
        <WhyChooseUs />
      </section>

      <section id="services" className="py-20 lg:py-32 bg-slate-100/50 dark:bg-[#0d0d0d]">
        <Services />
      </section>

      <section id="technologies" className="py-20 lg:py-32">
        <Technologies />
      </section>

      <section id="portfolio" className="py-20 lg:py-32 bg-slate-100/50 dark:bg-[#0d0d0d]">
        <Portfolio />
      </section>

      <section id="testimonials" className="py-20 lg:py-32">
        <Testimonials />
      </section>

      <section id="contact" className="py-20 lg:py-32 bg-slate-100/50 dark:bg-[#0d0d0d]">
        <Contact />
      </section>
    </>
  );
};

export default Home;

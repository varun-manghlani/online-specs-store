import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../header/Navbar';
import Slider from '../Slider/Slider';
import Banner from '../Banner/Banner';
import Products from '../Products/Products';
import Banner1 from '../Banner1/Banner1';
import Banner2 from '../Banner2/Banner2';
import PostSlider from '../Post/Post';
import Footer from '../Footer/Footer';
import Contact from '../Contact/Contact';

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <>
      <Navbar />
      <Slider />
      <Banner />
      <div id="product-section">
        <Products />
      </div>
      <Banner1 />
      <Banner2 />
      <PostSlider />
      <div id="contact-section">
        <Contact />
      </div>
      <Footer />
    </>
  );
};

export default Home;

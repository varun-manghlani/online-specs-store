import React from 'react';
import Navbar from '../header/Navbar';
import './About.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram } from '@fortawesome/free-brands-svg-icons';
import Footer from '../Footer/Footer';

const About = () => {
  return (
    <>
      <Navbar />
      <h1>About us</h1>
      <p>
        Avtar Opticals is one of the leading businesses in the Opticians. Also known for Opticians, Sunglass Dealers, Eye Clinics, Eye Testing Clinics, Contact Lens Dealers-Varilux, Optician Eye Test, Sunglass Dealers-Rayban, Frame Dealers-Rayban and much more. We are a leading online eyewear brand specializing in youthful, fashion-forward innovative range of spectacles, sunglasses, prescription sunglasses, computer glasses, frames & specialized lenses. Driven towards helping millions improve their vision & lead better lives.
        We brings up-to-the-minute eye care solutions backed by high quality & trendy products, exceptional customer service and fast deliveries with hassle-free returns.
        <br /> 
        Address- opp. Uttam Talkies, nandini road bhilai (CG, Bhilai, Chhattisgarh, Bhilai Nagar, India, Chhattisgarh
        079871 70637
        <br />
        avtaropt@gmail.com 
        <br />
        <div className="social-icons">
          <a href="https://www.facebook.com/avtaroptical" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faFacebook} />
          </a>
          <a href="https://www.instagram.com/avtar_optical/" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faInstagram} />
          </a>
        </div>
      </p>
      <Footer />
    </>
  );
}

export default About;



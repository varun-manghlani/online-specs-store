import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { Link } from 'react-router-dom';


const FooterContainer = styled.footer`
  background-color: #2b3b50;
  color: white;
  padding: 40px 0;
`;

const FooterInnerContainer = styled.div`
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  margin: 0 103px; /* Added margin */
  
  @media (max-width: 768px) {
    margin: 0 20px;
    justify-content: center;
  }
`;

const FooterColumn = styled.div`
  flex: 1;
  min-width: 200px;
  margin: 10px;

  @media (max-width: 768px) {
    min-width: 100%;
  }
`;

const FooterLogo = styled.img`
  height: 100px;
  width: 250px;
  margin-bottom: 20px;
  object-fit: cover;
`;

const FooterHeading = styled.h4`
  margin-bottom: 15px;
  font-size: 25px;
  color: white;
  @media (max-width: 768px) {
    text-align: center;
  }
`;

const FooterList = styled.ul`
  list-style: none;
  padding: 0;
`;

const FooterListItem = styled.li`
  margin-bottom: 10px;
`;

const FooterLink = styled.a`
  color: white;
  text-decoration: none;
`;

const FooterInput = styled.input`
  padding: 10px;
  width: 80%; /* Default width */
  margin-right: 5px;

  @media (max-width: 768px) {
    width: calc(100% - 20px); /* Adjust width to match the button width minus margins */
    margin-right: 0;
    margin-bottom: 10px;
  }
`;

const FooterButton = styled.button`
  padding: 10px;
  background-color: red;
  color: #fff;
  border: none;
  cursor: pointer;
  margin-top: 12px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const FooterSocial = styled.div`
  display: flex;
  // justify-content: center;
  margin-top: 10px;

  a {
    color: white;
    margin-right: 10px;
    text-decoration: none;
    font-size: 20px;
  }

  @media (max-width: 768px) {
    text-align: center;
    margin-top: 10px;
    justify-content: center;
  }
`;

const FooterBottom = styled.div`
  text-align: center;
  padding: 20px 0;
  background-color: #223040;
`;

const FooterParagraph = styled.p`
  color: white;
  margin: 0;
`;

const FooterParagraph1 = styled.p`
  margin: 0 auto;
  color: white;
`;




const Footer = () => {
  return (
    <FooterContainer>
      <FooterInnerContainer>
        <FooterColumn>
          <FooterLogo src="/images/logo3.jpg" alt="YourSpex Logo" />
          <FooterParagraph></FooterParagraph>
          <FooterParagraph>Address: opp. Uttam Talkies,nandini road bhilai (CG, Bhilai, Chhattisgarh, Bhilai Nagar, India,) Chhattisgarh</FooterParagraph>
          <FooterParagraph></FooterParagraph>
          <FooterParagraph>India</FooterParagraph>
          <FooterParagraph>Phone: 079871 70637</FooterParagraph>
          <FooterParagraph>WhatsApp: </FooterParagraph>
          {/* <FooterParagraph>Working hours: 10.00A.M - 7.00P.M</FooterParagraph> */}
          <FooterParagraph>Email: avtaropt@gmail.com </FooterParagraph>
        </FooterColumn>
        <FooterColumn>
          <FooterHeading>My Account</FooterHeading>
          <FooterList>
            <FooterListItem><FooterLink href="#">My Account</FooterLink></FooterListItem>
            <FooterListItem><FooterLink href="#">Login</FooterLink></FooterListItem>
            <FooterListItem><FooterLink href="#">Shopping Cart</FooterLink></FooterListItem>
            <FooterListItem><FooterLink href="#">My Wishlist</FooterLink></FooterListItem>
            <FooterListItem><FooterLink href="#">Track Order</FooterLink></FooterListItem>
          </FooterList>
        </FooterColumn>
        <FooterColumn>
          <FooterHeading>Information</FooterHeading>
          <FooterList>
            <FooterListItem><FooterLink href="#">Home</FooterLink></FooterListItem>
            <FooterListItem><FooterLink href="#Products">Products</FooterLink></FooterListItem>
            <FooterListItem><FooterLink as={Link} to="/About">About Us</FooterLink></FooterListItem>
            <FooterListItem><FooterLink href="#Contact">Contact Us</FooterLink></FooterListItem>
            <FooterListItem><FooterLink as={Link} to="/Privacy">Privacy policy</FooterLink></FooterListItem>
            <FooterListItem><FooterLink as={Link} to="/Terms">Terms & Condition</FooterLink></FooterListItem>
            {/* <FooterListItem><FooterLink href="#">Stores</FooterLink></FooterListItem> */}
          </FooterList>
        </FooterColumn>
        <FooterColumn>
          <FooterHeading>Newsletter</FooterHeading>
          <FooterParagraph>Subscribe to our newsletter.</FooterParagraph>
          <FooterInput type="email" placeholder="Enter your email address" />
          <FooterButton>SUBSCRIBE</FooterButton>
          <FooterSocial>
            <a href="https://www.facebook.com/avtaroptical" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faFacebook} />
            </a>
            <a href="https://www.instagram.com/avtar_optical/" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
          </FooterSocial>
        </FooterColumn>
      </FooterInnerContainer>
      <FooterBottom>
        <FooterParagraph1>Copyright © 2024 TechCherry Pvt Ltd. All rights reserved.</FooterParagraph1>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;


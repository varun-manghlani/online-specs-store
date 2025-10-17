import React from 'react';
import styled from 'styled-components';

// Define styled components
const BannerContainer = styled.div`
  width: 100%;
  overflow: hidden; /* Ensure no overflow */
`;

const BannerImage = styled.img`
  width: 100%; /* Make the image responsive */
  height: auto; /* Maintain aspect ratio */
  display: block; /* Remove any extra space below the image */
  @media (max-width: 768px) {
    /* Styles for tablet and smaller devices */
    width: 100%;
    height: auto;
  }
  @media (max-width: 480px) {
    /* Styles for mobile devices */
    width: 100%;
    height: auto;
  }
`;

const Banner1 = () => {
  return (
    <BannerContainer>
      <BannerImage src="./images/img1.webp" alt="Banner1" />
    </BannerContainer>
  );
};

export default Banner1;


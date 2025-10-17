// Banner.js
import React from 'react';
import styled from 'styled-components';

const BannerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
`;

const ImageWrapper = styled.div`
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const ImageItem = styled.img`
  width: 32%;
  border-radius: 10px;
  transition: transform 0.3s ease-in-out;

  &:hover {
    transform: scale(1.1);
  }

  @media (max-width: 768px) {
    width: 100%;
    margin-bottom: 20px;

    &:last-child {
      margin-bottom: 0;
    }

    &:hover {
      transform: scale(1.05);
    }
  }
`;

const Banner = () => {
  return (
    <BannerContainer>
      <ImageWrapper>
        <ImageItem src="./images/ad1.webp" alt="Eyeglasses" />
        <ImageItem src="./images/ad2.webp" alt="Sunglasses" />
        <ImageItem src="./images/ad3.webp" alt="Eye Test" />
      </ImageWrapper>
    </BannerContainer>
  );
};

export default Banner;




import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  width: 90%; /* Use a percentage for responsive width */
  max-width: 1240px; /* Max width to keep it from getting too wide on large screens */
  margin: 40px auto; /* Center container */
  background-color: #fff;
  padding: 20px;
  box-shadow: 0 6px 25px rgba(0, 0, 0, 0.2); /* Increased shadow for a more pronounced effect */
  text-align: center;

  @media (max-width: 1240px) {
    width: 95%; /* Adjust width for slightly smaller screens */
    margin: 20px auto; /* Adjust margin for smaller screens */
    padding: 15px; /* Slightly reduced padding */
  }

  @media (max-width: 768px) {
    width: calc(100% - 2px); /* Reduce width by 2px for smaller screens */
    padding: 10px; /* Further reduced padding */
  }

  @media (max-width: 480px) {
    width: calc(100% - 4px); /* Reduce width by an additional 2px on very small screens */
    padding: 5px; /* Even more reduced padding on very small screens */
  }
`;

const Title = styled.h1`
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 20px;

  @media (max-width: 600px) {
    font-size: 24px; /* Smaller font size on small screens */
  }
`;

const ImageRow = styled.div`
  display: flex;
  flex-wrap: wrap; /* Allow wrapping on smaller screens */
  gap: 10px; /* Space between images */
  justify-content: center; /* Center images */
`;

const ImageContainer = styled.div`
  flex: 1 1 300px; /* Flex grow and shrink, basis for responsive layout */
  max-width: 100%; /* Ensure container doesn’t exceed parent width */
  overflow: hidden;

  @media (max-width: 600px) {
    flex: 1 1 100%; /* Full width for images on small screens */
    margin: 0; /* Remove margins on small screens */
  }
`;

const Image = styled.img`
  width: 100%;
  height: auto;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  }
`;

const Banner2 = () => {
  return (
    <Container>
      <Title>Confused? Have a Look at our Guides!</Title>
      <ImageRow>
        <ImageContainer>
          <Image src="./images/b1.webp" alt="Guide 1" />
        </ImageContainer>
        <ImageContainer>
          <Image src="./images/b2.webp" alt="Guide 2" />
        </ImageContainer>
        <ImageContainer>
          <Image src="./images/b3.webp" alt="Guide 3" />
        </ImageContainer>
      </ImageRow>
    </Container>
  );
};

export default Banner2;




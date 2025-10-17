import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import { Navigation, Autoplay } from 'swiper/modules';
import styled from 'styled-components';

// Styled components
const SliderContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 0;
  position: relative;

  @media (max-width: 768px) {
    padding: 20px 0;
  }

  @media (max-width: 480px) {
    padding: 10px 0;
  }
`;

const Heading = styled.h2`
  font-size: 3em;
  margin-bottom: 20px;
  text-align: center;
  color: #333;

  @media (max-width: 768px) {
    font-size: 1.5em;
    margin-bottom: 15px;
  }

  @media (max-width: 480px) {
    font-size: 2em;
    margin-bottom: 10px;
  }
`;

const Post = styled.div`
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  text-align: center;
  padding: 20px;

  @media (max-width: 480px) {
    padding: 15px;
  }
`;

const PostImage = styled.img`
  width: 100%;
  height: auto;
  border-bottom: 1px solid #ddd;
  margin-bottom: 15px;

  @media (max-width: 480px) {
    margin-bottom: 10px;
  }
`;

const PostTitle = styled.h3`
  font-size: 1.25em;
  margin-bottom: 10px;

  @media (max-width: 480px) {
    font-size: 1.1em;
    margin-bottom: 8px;
  }
`;

const PostText = styled.p`
  font-size: 1em;
  color: #666;

  @media (max-width: 480px) {
    font-size: 0.9em;
  }
`;

const NavigationButton = styled.div`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 44px;
  height: 44px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: black;
  font-size: 80px;

  &.prev {
    left: -50px;
  }

  &.next {
    right: -50px;
  }

  @media (max-width: 768px) {
    width: 36px;
    height: 36px;
    font-size: 60px;

    &.prev {
      left: 5px;
    }

    &.next {
      right: 5px;
    }
  }

  @media (max-width: 480px) {
    width: 30px;
    height: 30px;
    font-size: 48px;

    &.prev {
      left: 2px;
    }

    &.next {
      right: 2px;
    }
  }
`;

// Component
const PostSlider = () => {
  return (
    <SliderContainer>
      <Heading>Recent Posts</Heading>
      <NavigationButton className="prev">‹</NavigationButton>
      <NavigationButton className="next">›</NavigationButton>
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={10}
        slidesPerView={1}
        navigation={{
          prevEl: '.prev',
          nextEl: '.next',
        }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop
        breakpoints={{
          1200: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          480: {
            slidesPerView: 1,
            spaceBetween: 10,
          },
        }}
      >
        {[1, 2, 3, 4, 5, 6].map((index) => (
          <SwiperSlide key={index}>
            <Post>
              <PostImage src={`/images/np${index}.webp`} alt={`Image ${index}`} />
              <PostTitle>
                Discover the Timeless Appeal of Our Best-Selling Thick Black Frames at YourSpex
              </PostTitle>
              <PostText>
                Discover the timeless appeal of YourSpex's best-selling thick black frames durable, with our blog. Bold, durable, and versatile, these frames offer a stylish and comfortable fit.
              </PostText>
            </Post>
          </SwiperSlide>
        ))}
      </Swiper>
    </SliderContainer>
  );
};

export default PostSlider;

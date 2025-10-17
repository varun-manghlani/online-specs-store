import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

// Define styled components
const Container = styled.div`
  width: 100%;
  overflow: hidden;
  text-align: center;
  padding: 20px 0;
  position: relative;
`;

const SliderContainer = styled.div`
  width: 90%;
  max-width: 1240px;
  margin: 0 auto;
  overflow: hidden;
  position: relative;
`;

const SliderTitle = styled.h2`
  margin-bottom: 20px;
  font-size: 24px;
  font-weight: bold;
`;

const Slider = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
`;

const SliderInner = styled.div`
  display: flex;
  transition: transform 0.4s ease-in-out;
`;

const Slide = styled.div`
  flex: 1 0 25%;
  max-width: 25%;
  box-sizing: border-box;
  padding: 10px;
  position: relative;
  transition: transform 0.4s ease-in-out;

  @media (max-width: 992px) {
    flex: 1 0 33.33%;
    max-width: 33.33%;
  }

  @media (max-width: 768px) {
    flex: 1 0 50%;
    max-width: 50%;
  }

  @media (max-width: 576px) {
    flex: 1 0 100%;
    max-width: 100%;
  }
`;

const SlideContent = styled.div`
  background-color: #fff;
  padding: 10px;
  border-radius: 8px;
  position: relative;
  transition: transform 0.3s ease; /* Smooth transition for scaling */

  &:hover {
    transform: scale(1.05); /* Increase size on hover */
    z-index: 1; /* Ensure it appears above other elements */
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2); /* Add shadow for better effect */
  }
`;

const SlideDetails = styled.div`
  padding: 10px 0;
  text-align: center;
`;

const SlideDetailText = styled.p`
  margin: 5px 0;
`;

const StarContainer = styled.div`
  position: absolute;
  bottom: 10px;
  right: 10px;
  display: flex;
`;

const StarIcon = styled(FontAwesomeIcon)`
  color: gold;
  margin-left: 2px;
  font-size: 16px;
`;

const NavigationButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(255, 255, 255, 0.8);
  border: none;
  font-size: 24px;
  cursor: pointer;
  padding: 10px;
  z-index: 1;

  &:focus {
    outline: none;
  }

  @media (max-width: 576px) {
    padding: 5px;
    font-size: 18px;
  }
`;

const PrevButton = styled(NavigationButton)`
  left: 20px;

  @media (max-width: 576px) {
    left: -5px; /* Move out of container by 10px */
  }
`;

const NextButton = styled(NavigationButton)`
  right: 20px;

  @media (max-width: 576px) {
    right: -5px; /* Move out of container by 10px */
  }
`;

// Array of product details
const allProducts = [
  { imgSrc: '/images/p1.jpg', title: 'Yourspex Black Glossy Spex', price: '₹999', oldPrice: '₹1,499', discount: '33% OFF'},
  { imgSrc: '/images/p2.jpg', title: 'Yourspex Thick Pink Sunglasses', price: '₹999', oldPrice: '₹1,499', discount: '33% OFF' },
  { imgSrc: '/images/p3.jpg', title: 'Yourspex+ Thick Black Frame', price: '₹1,499', oldPrice: '₹2,999', discount: '50% OFF' },
  { imgSrc: '/images/p4.jpg', title: 'Yourspex Vintage Sunglass UV400', price: '₹599', oldPrice: '₹999', discount: '40% OFF' },
  { imgSrc: '/images/p5.jpg', title: 'Yourspex Golden Square UV 400', price: '₹799', oldPrice: '₹3,145', discount: '75% OFF' },
  { imgSrc: '/images/p6.jpg', title: 'Yourspex Golden Square UV 400', price: '₹999', oldPrice: '₹3,145', discount: '75% OFF' },
  { imgSrc: '/images/p7.jpg', title: 'Yourspex Golden Square UV 400', price: '₹1,499', oldPrice: '₹3,145', discount: '75% OFF' },
  { imgSrc: '/images/p8.jpg', title: 'Yourspex Golden Square UV 400', price: '₹599', oldPrice: '₹3,145', discount: '75% OFF' },
  { imgSrc: '/images/p9.jpg', title: 'Yourspex Golden Square UV 400', price: '₹799', oldPrice: '₹3,145', discount: '75% OFF' },
  { imgSrc: '/images/p10.jpg', title: 'Yourspex Golden Square UV 400', price: '₹1,199', oldPrice: '₹3,145', discount: '75% OFF' },
];

const Product = () => {
  const [visibleProducts, setVisibleProducts] = useState(allProducts.slice(0, 4));
  const [currentIndex, setCurrentIndex] = useState(0);

  const getPreviousIndex = () => (currentIndex - 1 + allProducts.length) % allProducts.length;
  const getNextIndex = () => (currentIndex + 1) % allProducts.length;

  const updateImages = (index) => {
    const newProducts = [
      allProducts[(index + 0) % allProducts.length],
      allProducts[(index + 1) % allProducts.length],
      allProducts[(index + 2) % allProducts.length],
      allProducts[(index + 3) % allProducts.length]
    ];
    setVisibleProducts(newProducts);
  };

  const goToPrevSlide = () => {
    const prevIndex = getPreviousIndex();
    setCurrentIndex(prevIndex);
    updateImages(prevIndex);
  };

  const goToNextSlide = () => {
    const nextIndex = getNextIndex();
    setCurrentIndex(nextIndex);
    updateImages(nextIndex);
  };

  useEffect(() => {
    updateImages(currentIndex);
    const interval = setInterval(() => {
      goToNextSlide();
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <Container id='Products'>
      <SliderTitle>BESTSELLER PRODUCTS</SliderTitle>
      <SliderContainer>
        <Slider>
          <SliderInner>
            {visibleProducts.map((product, i) => (
              <Slide key={i}>
                <SlideContent>
                  <img src={product.imgSrc} alt={product.title} style={{ width: '100%', height: 'auto' }} />
                  <SlideDetails>
                    {product.discount && <SlideDetailText style={{ color: 'red', fontWeight: 'bold' }}>{product.discount}</SlideDetailText>}
                    <SlideDetailText>{product.title}</SlideDetailText>
                    {product.oldPrice && <SlideDetailText style={{ textDecoration: 'line-through' }}>{product.oldPrice}</SlideDetailText>}
                    <SlideDetailText>{product.price}</SlideDetailText>
                  </SlideDetails>
                  <StarContainer>
                    {[...Array(5)].map((_, index) => (
                      <StarIcon key={index} icon={faStar} />
                    ))}
                  </StarContainer>
                </SlideContent>
              </Slide>
            ))}
          </SliderInner>
        </Slider>
      </SliderContainer>
      <PrevButton onClick={goToPrevSlide}>
        <FontAwesomeIcon icon={faChevronLeft} />
      </PrevButton>
      <NextButton onClick={goToNextSlide}>
        <FontAwesomeIcon icon={faChevronRight} />
      </NextButton>
    </Container>
  );
};

export default Product;


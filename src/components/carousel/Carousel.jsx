import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CarouselContainer = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.midnight};
`;

const CarouselTrack = styled.div`
  display: flex;
  height: 100%;
  transition: transform 0.5s ease-in-out;
  transform: translateX(-${({ currentIndex }) => currentIndex * 100}%);
`;

const CarouselSlide = styled.div`
  min-width: 100%;
  height: 100%;
  position: relative;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

const CarouselButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${({ direction }) => (direction === 'left' ? 'left: 1rem;' : 'right: 1rem;')}
  background: ${({ theme }) => theme.colors.electricBlue};
  color: ${({ theme }) => theme.colors.black};
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${({ theme }) => theme.transitions.normal};
  box-shadow: ${({ theme }) => theme.shadows.glow};
  z-index: 10;
  opacity: 0.9;

  &:hover {
    opacity: 1;
    transform: translateY(-50%) scale(1.1);
    background: ${({ theme }) => theme.colors.white};
  }

  &:active {
    transform: translateY(-50%) scale(0.95);
  }
`;

const CarouselDots = styled.div`
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  z-index: 10;
`;

const Dot = styled.button`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${({ active, theme }) =>
    active ? theme.colors.electricBlue : 'rgba(255, 255, 255, 0.5)'};
  transition: all ${({ theme }) => theme.transitions.fast};
  box-shadow: ${({ active, theme }) =>
    active ? theme.shadows.glow : 'none'};

  &:hover {
    background: ${({ theme }) => theme.colors.electricBlue};
    transform: scale(1.2);
  }
`;

const Carousel = ({ images, autoPlay = true, interval = 4000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      goToNext();
    }, interval);

    return () => clearInterval(timer);
  }, [currentIndex, autoPlay, interval]);

  return (
    <CarouselContainer>
      <CarouselTrack currentIndex={currentIndex}>
        {images.map((image, index) => (
          <CarouselSlide key={index}>
            <img src={image.src} alt={image.alt || `Slide ${index + 1}`} />
          </CarouselSlide>
        ))}
      </CarouselTrack>

      {/* Navigation Buttons */}
      <CarouselButton direction="left" onClick={goToPrevious}>
        <ChevronLeft size={24} />
      </CarouselButton>
      <CarouselButton direction="right" onClick={goToNext}>
        <ChevronRight size={24} />
      </CarouselButton>

      {/* Dots Indicator */}
      <CarouselDots>
        {images.map((_, index) => (
          <Dot
            key={index}
            active={index === currentIndex}
            onClick={() => goToSlide(index)}
          />
        ))}
      </CarouselDots>
    </CarouselContainer>
  );
};

export default Carousel;
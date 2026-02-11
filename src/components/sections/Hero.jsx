import React, { useState, useRef } from 'react';
import styled from 'styled-components';
import { Play, Pause, ChevronDown } from 'lucide-react';
import Button from '../common/Button';
import { fadeIn, bounce } from '../../styles/animations';

const HeroSection = styled.section`
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 5rem;
  background-image: 
    linear-gradient(rgba(0, 212, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 212, 255, 0.05) 1px, transparent 1px);
  background-size: 50px 50px;
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent, ${({ theme }) => theme.colors.midnight}, ${({ theme }) => theme.colors.black});
  opacity: 0.9;
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 10;
  max-width: 1280px;
  margin: 0 auto;
  padding: 5rem 1.5rem;
  width: 100%;
`;

const HeroGrid = styled.div`
  display: grid;
  gap: 3rem;
  align-items: center;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr 1fr;
  }
`;

const HeroText = styled.div`
  animation: ${fadeIn} 1s ease-out forwards;
  opacity: 0;
`;

const Kicker = styled.div`
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.electricBlue};
  font-size: 0.875rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
`;

const HeroTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: ${({ theme }) => theme.fontWeights.black};
  font-size: clamp(3.5rem, 8vw, 6rem);
  letter-spacing: -0.02em;
  line-height: 0.95;
  margin-bottom: 1.5rem;
`;

const GradientText = styled.span`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.electricBlue} 0%, ${({ theme }) => theme.colors.white} 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const HeroDescription = styled.p`
  font-size: clamp(1.125rem, 2vw, 1.25rem);
  color: ${({ theme }) => theme.colors.gray[300]};
  margin-bottom: 2rem;
  max-width: 36rem;
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`;

// VIDEO CONTAINER WITH OVERLAY
const VideoContainer = styled.div`
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  aspect-ratio: 16 / 9;
  position: relative;
  cursor: pointer;
  background: ${({ theme }) => theme.colors.midnight};
  
  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  /* Dim overlay when not playing */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.3);
    opacity: ${({ isPlaying }) => (isPlaying ? 0 : 1)};
    transition: opacity ${({ theme }) => theme.transitions.normal};
    pointer-events: none;
  }
`;

// PLAY/PAUSE BUTTON
const PlayButton = styled.button`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: ${({ theme }) => theme.colors.electricBlue};
  color: ${({ theme }) => theme.colors.black};
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${({ theme }) => theme.transitions.normal};
  box-shadow: ${({ theme }) => theme.shadows.glow};
  opacity: ${({ isPlaying }) => (isPlaying ? 0 : 1)};
  pointer-events: ${({ isPlaying }) => (isPlaying ? 'none' : 'auto')};
  z-index: 10;

  &:hover {
    transform: translate(-50%, -50%) scale(1.15);
    background: ${({ theme }) => theme.colors.white};
  }

  svg {
    margin-left: ${({ isPlaying }) => (isPlaying ? '0' : '4px')}; /* Center the play icon */
  }
`;

// PAUSE BUTTON (appears on hover when playing)
const PauseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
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
  opacity: ${({ isPlaying }) => (isPlaying ? 0 : 1)};
  z-index: 10;

  ${VideoContainer}:hover & {
    opacity: ${({ isPlaying }) => (isPlaying ? 1 : 0)};
  }

  &:hover {
    transform: scale(1.1);
    background: ${({ theme }) => theme.colors.white};
  }
`;

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 3rem;
  left: 50%;
  transform: translateX(-50%);
  animation: ${bounce} 2s infinite;
`;

const Hero = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <HeroSection id="home">
      <Overlay />
      
      <HeroContent>
        <HeroGrid>
          <HeroText>
            <Kicker>YARIS Media Consulting</Kicker>
            <HeroTitle>
              We help brands
              <br />
              <GradientText>ship smarter,</GradientText>
              <br />
              <GradientText>faster.</GradientText>
            </HeroTitle>
            <HeroDescription>
              Strategy, creative production, and digital campaigns for companies that want traction — not theory.
            </HeroDescription>
            <ButtonGroup>
              <Button variant="primary">BOOK INTRO CALL</Button>
              <Button variant="secondary">SEE CASE STUDIES</Button>
            </ButtonGroup>
          </HeroText>

          {/* VIDEO WITH PLAY BUTTON OVERLAY */}
          <VideoContainer 
            onClick={handlePlayPause}
            isPlaying={isPlaying}
          >
            <video 
              ref={videoRef}
              loop
              playsInline
              poster="/videos/thumbnail.jpg"
            >
              <source src="/videos/homePageVideoSinCity.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            
            {/* Large Play Button (center, shows when paused) */}
            <PlayButton isPlaying={isPlaying}>
              <Play size={32} />
            </PlayButton>

            {/* Small Pause Button (top right, shows on hover when playing) */}
            <PauseButton isPlaying={isPlaying}>
              <Pause size={20} />
            </PauseButton>
          </VideoContainer>

        </HeroGrid>
      </HeroContent>

      <ScrollIndicator>
        <ChevronDown style={{ color: '#00d4ff' }} size={32} />
      </ScrollIndicator>
    </HeroSection>
  );
};

export default Hero;
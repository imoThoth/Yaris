import React from 'react';
import styled from 'styled-components';
import { Sparkles } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import MediaPlaceholder from '../common/MediaPlaceholder';
import { slideUp } from '../../styles/animations';

const AboutSection = styled.section`
  padding: 8rem 1.5rem;
  background: linear-gradient(to bottom, ${({ theme }) => theme.colors.black}, ${({ theme }) => theme.colors.midnight});
`;

const AboutContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
`;

const AboutGrid = styled.div`
  display: grid;
  gap: 3rem;
  align-items: center;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr 1fr;
  }
`;

const AboutText = styled.div`
  animation: ${slideUp} 0.8s ease-out forwards;
  opacity: 0;
`;

const Description = styled.p`
  font-size: 1.125rem;
  color: ${({ theme }) => theme.colors.gray[300]};
  margin-bottom: 1.5rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

// IMAGE CONTAINER
const ImageContainer = styled.div`
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  aspect-ratio: 1 / 1;
  position: relative;
  background: ${({ theme }) => theme.colors.midnight};
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform ${({ theme }) => theme.transitions.slow};
  }

  /* Hover zoom effect */
  &:hover img {
    transform: scale(1.05);
  }

  /* Optional: Blue overlay on hover */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, ${({ theme }) => theme.colors.electricBlue}33, transparent);
    opacity: 0;
    transition: opacity ${({ theme }) => theme.transitions.normal};
    pointer-events: none;
  }

  &:hover::after {
    opacity: 1;
  }
`;


const About = () => {
  return (
    <AboutSection>
      <AboutContainer>
        <AboutGrid>
          <AboutText>
            <SectionHeader 
              title="About"
              highlightText="Us"
            />
            <Description>
              Small, technical consulting partner for brands who need clarity, systems, and execution — without hiring a full media agency.
            </Description>
            <Description>
              We combine strategic thinking with hands-on production to deliver campaigns that convert. No fluff, just results.
            </Description>
          </AboutText>

          <ImageContainer>
            <img 
              src="/images/yaris.jpg" 
              alt="About YARIS Media Consulting - Our team and studio"
              loading="lazy"
            />
          </ImageContainer>

        </AboutGrid>
      </AboutContainer>
    </AboutSection>
  );
};

export default About;
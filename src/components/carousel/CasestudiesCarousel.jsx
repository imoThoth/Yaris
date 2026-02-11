import React from 'react';
import styled from 'styled-components';
import { CheckCircle } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import Carousel from './Carousel';

const CaseStudiesSection = styled.section`
  padding: 8rem 1.5rem;
  background: linear-gradient(to bottom, ${({ theme }) => theme.colors.black}, ${({ theme }) => theme.colors.midnight});
`;

const CaseStudiesContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
`;

const CaseStudiesGrid = styled.div`
  display: grid;
  gap: 3rem;
  align-items: center;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr 1fr;
  }
`;

const Description = styled.p`
  font-size: 1.125rem;
  color: ${({ theme }) => theme.colors.gray[300]};
  margin-bottom: 2rem;
`;

const ResultsList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ResultItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;

  svg {
    color: ${({ theme }) => theme.colors.electricBlue};
    margin-top: 0.25rem;
    flex-shrink: 0;
  }

  span {
    color: ${({ theme }) => theme.colors.gray[300]};
  }
`;

const CaseStudies = () => {
  const results = [
    'Engagement rate increased 67% through authentic storytelling',
    'Manual content workflow automated, saving 15 hours weekly',
    'Brand awareness campaign reached 2M+ impressions in 30 days'
  ];

  // Carousel images - Add your project screenshots here
  const carouselImages = [
    {
      src: '/images/madHouse.png',
      alt: 'Case Study 1 - Brand Campaign'
    },
    {
      src: '/images/yarisLoft.jpg',
      alt: 'Case Study 2 - Social Media Strategy'
    },
    {
      src: '/images/yarisRed.jpg',
      alt: 'Case Study 3 - Video Production'
    },
    {
      src: '/images/yaris.jpg',
      alt: 'Case Study 4 - Digital Marketing'
    },
  ];

  return (
    <CaseStudiesSection id="work">
      <CaseStudiesContainer>
        <CaseStudiesGrid>
          <div>
            <SectionHeader 
              title="Case"
              highlightText="Studies"
            />
            <Description>
              Real brand problems. Real shipped solutions.
            </Description>
            <ResultsList>
              {results.map((result, index) => (
                <ResultItem key={index}>
                  <CheckCircle size={20} />
                  <span>{result}</span>
                </ResultItem>
              ))}
            </ResultsList>
          </div>

          {/* CAROUSEL INSTEAD OF PLACEHOLDER */}
          <Carousel 
            images={carouselImages} 
            autoPlay={true}
            interval={4000}
          />

        </CaseStudiesGrid>
      </CaseStudiesContainer>
    </CaseStudiesSection>
  );
};

export default CaseStudies;
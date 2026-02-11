import React from 'react';
import styled from 'styled-components';
import { CheckCircle, Film } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import MediaPlaceholder from '../common/MediaPlaceholder';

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

          <MediaPlaceholder 
            type="project"
            title="PROJECT SCREENSHOTS"
            subtitle="Add case study visuals or video"
            icon={Film}
          />
        </CaseStudiesGrid>
      </CaseStudiesContainer>
    </CaseStudiesSection>
  );
};

export default CaseStudies;
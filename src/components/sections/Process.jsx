import React from 'react';
import styled from 'styled-components';
import SectionHeader from '../common/SectionHeader';
import Card from '../common/Card';

const ProcessSection = styled.section`
  padding: 8rem 1.5rem;
  background: ${({ theme }) => theme.colors.black};
  position: relative;
`;

const Pattern = styled.div`
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(0, 212, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 212, 255, 0.05) 1px, transparent 1px);
  background-size: 50px 50px;
  opacity: 0.3;
`;

const ProcessContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  position: relative;
  z-index: 10;
`;

const ProcessGrid = styled.div`
  display: grid;
  gap: 2rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const StepNumber = styled.div`
  color: ${({ theme }) => theme.colors.electricBlue};
  font-size: 4rem;
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  margin-bottom: 1rem;
`;

const StepTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: 1rem;
`;

const StepDescription = styled.p`
  color: ${({ theme }) => theme.colors.gray[300]};
`;

const Process = () => {
  const steps = [
    {
      number: '01',
      title: 'Discover',
      description: 'We dive deep to understand your brand, audience, and goals. No assumptions — just reality.'
    },
    {
      number: '02',
      title: 'Design',
      description: 'We craft compelling narratives and visual stories that resonate with your target market.'
    },
    {
      number: '03',
      title: 'Deliver',
      description: 'We ship, measure, and optimize. Real results you can track, not vanity metrics.'
    }
  ];

  return (
    <ProcessSection id="process">
      <Pattern />
      
      <ProcessContainer>
        <SectionHeader 
          title="Our"
          highlightText="Process"
          subtitle="Three steps to powerful media campaigns"
          centered
        />

        <ProcessGrid>
          {steps.map((step, index) => (
            <Card key={index} delay={index * 0.1}>
              <StepNumber>{step.number}</StepNumber>
              <StepTitle>{step.title}</StepTitle>
              <StepDescription>{step.description}</StepDescription>
            </Card>
          ))}
        </ProcessGrid>
      </ProcessContainer>
    </ProcessSection>
  );
};

export default Process;
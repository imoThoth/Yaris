import React from 'react';
import styled from 'styled-components';
import { Film, Users, TrendingUp } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import Card from '../common/Card';
import IconBox from '../common/IconBox';

const ServicesSection = styled.section`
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

const ServicesContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  position: relative;
  z-index: 10;
`;

const ServicesGrid = styled.div`
  display: grid;
  gap: 2rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const ServiceCard = styled(Card)`
  text-align: center;

  &:hover .service-icon {
    transform: scale(1.1) rotate(5deg);
  }
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: 1rem;
`;

const ServiceDescription = styled.p`
  color: ${({ theme }) => theme.colors.gray[300]};
`;

const Services = () => {
  const services = [
    {
      icon: Film,
      title: 'Strategy Sprints',
      description: 'Problem framing, content roadmap, priorities, and execution plan delivered in weeks, not months.'
    },
    {
      icon: Users,
      title: 'Creative & Production',
      description: 'Video production, photography, and conversion-focused creative that tells your story authentically.'
    },
    {
      icon: TrendingUp,
      title: 'Digital Campaigns',
      description: 'Data-driven media strategies that maximize reach, engagement, and ROI across all platforms.'
    }
  ];

  return (
    <ServicesSection id="services">
      <Pattern />
      
      <ServicesContainer>
        <SectionHeader 
          title="Our"
          highlightText="Services"
          subtitle="End-to-end media solutions that drive growth"
          centered
        />

        <ServicesGrid>
          {services.map((service, index) => (
            <ServiceCard key={index} delay={index * 0.1}>
              <IconBox icon={service.icon} />
              <ServiceTitle>{service.title}</ServiceTitle>
              <ServiceDescription>{service.description}</ServiceDescription>
            </ServiceCard>
          ))}
        </ServicesGrid>
      </ServicesContainer>
    </ServicesSection>
  );
};

export default Services;
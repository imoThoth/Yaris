import React from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.div`
  margin-bottom: 4rem;
  text-align: ${({ centered }) => (centered ? 'center' : 'left')};
`;

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: ${({ theme }) => theme.fontWeights.black};
  font-size: clamp(3rem, 5vw, 4rem);
  letter-spacing: -0.02em;
  line-height: 0.95;
  margin-bottom: 1rem;
`;

const HighlightText = styled.span`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.electricBlue} 0%, ${({ theme }) => theme.colors.white} 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.gray[300]};
`;

const SectionHeader = ({ title, highlightText, subtitle, centered = false }) => {
  return (
    <HeaderContainer centered={centered}>
      <Title>
        {title} {highlightText && <HighlightText>{highlightText}</HighlightText>}
      </Title>
      {subtitle && <Subtitle>{subtitle}</Subtitle>}
    </HeaderContainer>
  );
};

export default SectionHeader;
import React from 'react';
import styled from 'styled-components';

const PlaceholderContainer = styled.div`
  border: 2px dashed ${({ theme }) => theme.colors.electricBlue};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background: linear-gradient(
    135deg,
    rgba(0, 71, 171, 0.2),
    rgba(10, 14, 39, 0.4)
  );
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  transition: all ${({ theme }) => theme.transitions.normal};
  
  ${({ aspectRatio }) => {
    if (aspectRatio === 'aspect-video') {
      return `aspect-ratio: 16 / 9;`;
    } else if (aspectRatio === 'aspect-square') {
      return `aspect-ratio: 1 / 1;`;
    }
    return '';
  }}

  &:hover {
    border-color: ${({ theme }) => theme.colors.white};
    box-shadow: ${({ theme }) => theme.shadows.glowHover};
  }
`;

const PlaceholderContent = styled.div`
  text-align: center;
`;

const PlaceholderTitle = styled.div`
  color: ${({ theme }) => theme.colors.electricBlue};
  font-size: 0.875rem;
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  margin-bottom: 0.5rem;
  margin-top: 1rem;
`;

const PlaceholderSubtitle = styled.div`
  color: ${({ theme }) => theme.colors.gray[300]};
  font-size: 0.75rem;
`;

const MediaPlaceholder = ({ 
  type = 'video', 
  title, 
  subtitle, 
  icon: Icon, 
  aspectRatio = 'aspect-video' 
}) => {
  return (
    <PlaceholderContainer aspectRatio={aspectRatio}>
      <PlaceholderContent>
        {Icon && <Icon className="text-electric-blue" style={{ color: '#00d4ff', margin: '0 auto', marginBottom: '1rem' }} size={64} />}
        <PlaceholderTitle>
          {title || `${type.toUpperCase()} PLACEHOLDER`}
        </PlaceholderTitle>
        <PlaceholderSubtitle>
          {subtitle || `Add your ${type} here`}
        </PlaceholderSubtitle>
      </PlaceholderContent>
    </PlaceholderContainer>
  );
};

export default MediaPlaceholder;
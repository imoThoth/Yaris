import React from 'react';
import styled from 'styled-components';

const IconContainer = styled.div`
  display: inline-block;
  padding: 1rem;
  background: rgba(0, 212, 255, 0.1);
  border-radius: ${({ theme }) => theme.borderRadius.full};
  margin-bottom: 1.5rem;
  box-shadow: ${({ theme }) => theme.shadows.glow};
  transition: transform ${({ theme }) => theme.transitions.normal};

  svg {
    color: ${({ theme }) => theme.colors.electricBlue};
  }
`;

const IconBox = ({ icon: Icon, size = 48 }) => {
  return (
    <IconContainer className="service-icon">
      <Icon size={size} />
    </IconContainer>
  );
};

export default IconBox;
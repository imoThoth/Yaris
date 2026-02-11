import React from 'react';
import styled from 'styled-components';

const StyledCard = styled.div`
  background: ${({ theme }) => theme.colors.midnight};
  border: 1px solid ${({ theme }) => theme.colors.gray[800]};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 2rem;
  position: relative;
  overflow: hidden;
  transition: all ${({ theme }) => theme.transitions.slow};
  animation-delay: ${({ delay }) => delay}s;

  /* Shine effect on hover */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(0, 212, 255, 0.2),
      transparent
    );
    transition: left 0.6s;
  }

  &:hover {
    transform: translateY(-8px);
    border-color: ${({ theme }) => theme.colors.electricBlue};

    &::before {
      left: 100%;
    }
  }
`;

const Card = ({ children, className, delay = 0 }) => {
  return (
    <StyledCard className={className} delay={delay}>
      {children}
    </StyledCard>
  );
};

export default Card;
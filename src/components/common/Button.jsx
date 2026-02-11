import React from 'react';
import styled from 'styled-components';

const StyledButton = styled.button`
  padding: 1rem 2rem;
  font-size: 0.875rem;
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  letter-spacing: 0.1em;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  transition: all ${({ theme }) => theme.transitions.normal};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  white-space: nowrap;

  ${({ variant, theme }) => {
    if (variant === 'primary') {
      return `
        background: ${theme.colors.electricBlue};
        color: ${theme.colors.black};
        box-shadow: ${theme.shadows.glow};

        &:hover {
          background: ${theme.colors.white};
          transform: translateY(-2px);
        }
      `;
    } else {
      return `
        background: transparent;
        color: ${theme.colors.electricBlue};
        border: 2px solid ${theme.colors.electricBlue};

        &:hover {
          background: ${theme.colors.electricBlue};
          color: ${theme.colors.black};
        }
      `;
    }
  }}
`;

const Button = ({ children, variant = 'primary', onClick, className, icon }) => {
  return (
    <StyledButton variant={variant} onClick={onClick} className={className}>
      {children}
      {icon && icon}
    </StyledButton>
  );
};

export default Button;
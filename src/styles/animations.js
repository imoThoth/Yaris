import { keyframes } from 'styled-components';

// Bounce animation for scroll indicator
export const bounce = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(10px);
  }
`;

// Fade in animation
export const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

// Slide up animation
export const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Card hover shine effect
export const shine = keyframes`
  from {
    left: -100%;
  }
  to {
    left: 100%;
  }
`;

// Gradient animation (optional)
export const gradientShift = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

export default {
  bounce,
  fadeIn,
  slideUp,
  shine,
  gradientShift,
};
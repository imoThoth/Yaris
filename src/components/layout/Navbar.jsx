import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  transition: all ${({ theme }) => theme.transitions.normal};
  
  ${({ scrolled, theme }) => scrolled && `
    backdrop-filter: blur(20px);
    background: rgba(10, 14, 39, 0.9);
    border-bottom: 1px solid rgba(0, 212, 255, 0.2);
  `}
`;

const NavInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  font-family: ${({ theme }) => theme.fonts.display};
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.electricBlue} 0%, ${({ theme }) => theme.colors.white} 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  font-size: 0.875rem;
`;

const NavLink = styled.a`
  color: ${({ theme }) => theme.colors.white};
  transition: color ${({ theme }) => theme.transitions.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.electricBlue};
  }
`;

const Navbar = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#services', label: 'Services' },
    { href: '#work', label: 'Work' },
    { href: '#process', label: 'Process' },
    { href: '#contact', label: 'Contact' }
  ];

  return (
    <Nav scrolled={scrollY > 50}>
      <NavInner>
        <Logo>YARIS</Logo>
        <NavLinks>
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </NavLinks>
      </NavInner>
    </Nav>
  );
};

export default Navbar;
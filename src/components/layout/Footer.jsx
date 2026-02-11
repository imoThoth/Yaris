import React from 'react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.colors.gray[800]};
  padding: 3rem 1.5rem;
  background: ${({ theme }) => theme.colors.black};
`;

const FooterInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-items: center;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.gray[500]};

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: row;
    justify-content: space-between;
  }
`;

const Logo = styled.div`
  font-size: 1.25rem;
  font-family: ${({ theme }) => theme.fonts.display};
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.electricBlue} 0%, ${({ theme }) => theme.colors.white} 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const FooterLinks = styled.div`
  display: flex;
  gap: 1.5rem;
`;

const FooterLink = styled.a`
  color: ${({ theme }) => theme.colors.gray[500]};
  transition: color ${({ theme }) => theme.transitions.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.electricBlue};
  }
`;

const Footer = () => {
  const footerLinks = [
    { href: '#', label: 'Privacy' },
    { href: '#', label: 'Terms' },
    { href: '#', label: 'LinkedIn' }
  ];

  return (
    <FooterContainer>
      <FooterInner>
        <Logo>YARIS</Logo>
        <div>© 2026 YARIS Media Consulting. All rights reserved.</div>
        <FooterLinks>
          {footerLinks.map((link) => (
            <FooterLink key={link.label} href={link.href}>
              {link.label}
            </FooterLink>
          ))}
        </FooterLinks>
      </FooterInner>
    </FooterContainer>
  );
};

export default Footer;
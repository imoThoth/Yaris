import React, { useState } from 'react';
import styled from 'styled-components';
import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import Modal from '../registration/Modal';
import RegistrationForm from '../registration/RegistrationForm';

const ContactSection = styled.section`
  padding: 8rem 1.5rem;
  background: linear-gradient(to bottom, ${({ theme }) => theme.colors.black}, ${({ theme }) => theme.colors.midnight});
`;

const ContactContainer = styled.div`
  max-width: 56rem;
  margin: 0 auto;
  text-align: center;
`;

const ContactTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: ${({ theme }) => theme.fontWeights.black};
  font-size: clamp(3.5rem, 8vw, 6rem);
  letter-spacing: -0.02em;
  line-height: 0.95;
  margin-bottom: 2rem;
`;

const GradientText = styled.span`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.electricBlue} 0%, ${({ theme }) => theme.colors.white} 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const ContactDescription = styled.p`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.gray[300]};
  margin-bottom: 3rem;
`;

const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: row;
    justify-content: center;
  }
`;

const EmailInput = styled.input`
  background: ${({ theme }) => theme.colors.midnight};
  border: 1px solid ${({ theme }) => theme.colors.gray[700]};
  color: ${({ theme }) => theme.colors.white};
  padding: 1rem 1.5rem;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  width: 100%;
  transition: border-color ${({ theme }) => theme.transitions.normal};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.electricBlue};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.gray[500]};
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 20rem;
  }
`;

const SubmitButton = styled(Button)`
  width: 100%;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: auto;
  }
`;

const Contact = () => {
  const [email, setEmail] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleGetStarted = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleFormSuccess = () => {
    // Close modal after successful submission
    setTimeout(() => {
      setIsModalOpen(false);
      setEmail(''); // Clear email input
    }, 2000);
  };

  return (
    <>
      <ContactSection id="contact">
        <ContactContainer>
          <ContactTitle>
            Ready to move
            <br />
            <GradientText>faster?</GradientText>
          </ContactTitle>
          <ContactDescription>
            Tell us what you're building. Let's create something remarkable together.
          </ContactDescription>
          <ContactForm onSubmit={handleGetStarted}>
            <EmailInput
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <SubmitButton 
              variant="primary"
              icon={<ArrowRight size={18} />}
              type="submit"
            >
              GET STARTED
            </SubmitButton>
          </ContactForm>
        </ContactContainer>
      </ContactSection>

      {/* Registration Modal */}
      <Modal isOpen={isModalOpen} onClose={handleModalClose}>
        <RegistrationForm 
          initialEmail={email}
          onSuccess={handleFormSuccess}
        />
      </Modal>
    </>
  );
};

export default Contact;
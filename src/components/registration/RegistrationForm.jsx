import React, { useState } from 'react';
import styled from 'styled-components';
import { Send, User, Mail, Briefcase, Phone, MessageSquare } from 'lucide-react';
import Button from '../common/Button';

const FormContainer = styled.div`
  padding: 3rem 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 2rem 1.5rem;
  }
`;

const FormTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: ${({ theme }) => theme.fontWeights.black};
  font-size: clamp(2rem, 5vw, 2.5rem);
  margin-bottom: 0.5rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.electricBlue} 0%, ${({ theme }) => theme.colors.white} 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const FormSubtitle = styled.p`
  color: ${({ theme }) => theme.colors.gray[300]};
  margin-bottom: 2rem;
  font-size: 1rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  color: ${({ theme }) => theme.colors.gray[300]};
  font-size: 0.875rem;
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: ${({ theme }) => theme.colors.electricBlue};
  }
`;

const InputWrapper = styled.div`
  position: relative;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  background: ${({ theme }) => theme.colors.black};
  border: 1px solid ${({ theme }) => theme.colors.gray[800]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  color: ${({ theme }) => theme.colors.white};
  font-size: 1rem;
  transition: all ${({ theme }) => theme.transitions.normal};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.electricBlue};
    box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1);
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.gray[600]};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  background: ${({ theme }) => theme.colors.black};
  border: 1px solid ${({ theme }) => theme.colors.gray[800]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  color: ${({ theme }) => theme.colors.white};
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;
  font-family: inherit;
  transition: all ${({ theme }) => theme.transitions.normal};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.electricBlue};
    box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1);
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.gray[600]};
  }
`;

const IconWrapper = styled.div`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.colors.gray[600]};
  pointer-events: none;
`;

const IconWrapperTextarea = styled(IconWrapper)`
  top: 1rem;
  transform: none;
`;

const SubmitButton = styled(Button)`
  width: 100%;
  margin-top: 1rem;
`;

const SuccessMessage = styled.div`
  padding: 1rem;
  background: rgba(0, 212, 255, 0.1);
  border: 1px solid ${({ theme }) => theme.colors.electricBlue};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  color: ${({ theme }) => theme.colors.electricBlue};
  text-align: center;
  margin-top: 1rem;
`;

const RegistrationForm = ({ initialEmail = '', onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: initialEmail,
    company: '',
    phone: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log('Form submitted:', formData);
    
    setIsSubmitting(false);
    setIsSubmitted(true);

    // Call success callback if provided
    if (onSuccess) {
      setTimeout(() => {
        onSuccess();
      }, 2000);
    }
  };

  if (isSubmitted) {
    return (
      <FormContainer>
        <FormTitle>Thank You! 🎉</FormTitle>
        <SuccessMessage>
          <p>We've received your registration!</p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>
            Our team will contact you at <strong>{formData.email}</strong> within 24 hours.
          </p>
        </SuccessMessage>
      </FormContainer>
    );
  }

  return (
    <FormContainer>
      <FormTitle>Get Started</FormTitle>
      <FormSubtitle>
        Fill out the form below and we'll get back to you within 24 hours.
      </FormSubtitle>

      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label htmlFor="name">
            <User size={16} />
            Full Name *
          </Label>
          <InputWrapper>
            <IconWrapper>
              <User size={18} />
            </IconWrapper>
            <Input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
          </InputWrapper>
        </FormGroup>

        <FormGroup>
          <Label htmlFor="email">
            <Mail size={16} />
            Email Address *
          </Label>
          <InputWrapper>
            <IconWrapper>
              <Mail size={18} />
            </IconWrapper>
            <Input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@company.com"
              required
            />
          </InputWrapper>
        </FormGroup>

        <FormGroup>
          <Label htmlFor="company">
            <Briefcase size={16} />
            Company Name *
          </Label>
          <InputWrapper>
            <IconWrapper>
              <Briefcase size={18} />
            </IconWrapper>
            <Input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Your Company Inc."
              required
            />
          </InputWrapper>
        </FormGroup>

        <FormGroup>
          <Label htmlFor="phone">
            <Phone size={16} />
            Phone Number
          </Label>
          <InputWrapper>
            <IconWrapper>
              <Phone size={18} />
            </IconWrapper>
            <Input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 123-4567"
            />
          </InputWrapper>
        </FormGroup>

        <FormGroup>
          <Label htmlFor="message">
            <MessageSquare size={16} />
            Tell us about your project
          </Label>
          <InputWrapper>
            <IconWrapperTextarea>
              <MessageSquare size={18} />
            </IconWrapperTextarea>
            <TextArea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="I'm interested in..."
            />
          </InputWrapper>
        </FormGroup>

        <SubmitButton 
          variant="primary"
          type="submit"
          disabled={isSubmitting}
          icon={<Send size={18} />}
        >
          {isSubmitting ? 'SUBMITTING...' : 'SUBMIT REQUEST'}
        </SubmitButton>
      </Form>
    </FormContainer>
  );
};

export default RegistrationForm;
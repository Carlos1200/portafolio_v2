import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const FooterContainer = styled(motion.footer)`
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%);
  border-top: 1px solid rgba(0, 212, 255, 0.3);
  padding: 2rem 0;
  text-align: center;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const FooterText = styled.p`
  color: #cccccc;
  margin-bottom: 1rem;
`;

const SocialLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const SocialLink = styled.a`
  color: #00d4ff;
  font-size: 1.5rem;
  transition: all 0.3s ease;

  &:hover {
    color: #ffffff;
    transform: scale(1.2);
  }
`;

const Copyright = styled.p`
  color: #888888;
  font-size: 0.9rem;
`;

const Footer = () => {
  return (
    <FooterContainer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <FooterContent>
        <FooterText>Ready to start your next adventure?</FooterText>
        <SocialLinks>
          <SocialLink href="https://github.com" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github"></i>
          </SocialLink>
          <SocialLink href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-linkedin"></i>
          </SocialLink>
          <SocialLink href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-twitter"></i>
          </SocialLink>
          <SocialLink href="mailto:contact@example.com">
            <i className="fas fa-envelope"></i>
          </SocialLink>
        </SocialLinks>
        <Copyright>
          © 2024 Portfolio. Made with ❤️ and lots of ☕
        </Copyright>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;

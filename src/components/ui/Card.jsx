import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const CardContainer = styled(motion.div)`
  background: rgba(26, 26, 46, 0.8);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 12px;
  padding: 2rem;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, #00d4ff, #ff6b6b, #4ecdc4);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover {
    border-color: rgba(0, 212, 255, 0.6);
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0, 212, 255, 0.1);

    &:before {
      opacity: 1;
    }
  }

  &.quest-card {
    background: linear-gradient(135deg, rgba(26, 26, 46, 0.9), rgba(22, 33, 62, 0.9));
    border: 2px solid rgba(0, 212, 255, 0.4);
    padding: 1.5rem;
    min-height: 300px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    &:hover {
      border-color: #00d4ff;
      box-shadow: 0 15px 30px rgba(0, 212, 255, 0.2);
    }
  }

  &.skill-card {
    text-align: center;
    padding: 1.5rem;
    min-height: 200px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    &:hover {
      background: rgba(0, 212, 255, 0.05);
    }
  }

  &.experience-card {
    background: linear-gradient(135deg, rgba(16, 16, 32, 0.9), rgba(26, 26, 46, 0.9));
    border-left: 4px solid #00d4ff;
    padding: 2rem;
    margin-bottom: 2rem;
    position: relative;

    &:before {
      content: '';
      position: absolute;
      left: -8px;
      top: 50%;
      transform: translateY(-50%);
      width: 12px;
      height: 12px;
      background: #00d4ff;
      border-radius: 50%;
      box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
    }
  }

  &.contact-card {
    background: rgba(16, 16, 32, 0.9);
    border: 1px solid rgba(255, 107, 107, 0.3);
    padding: 2rem;
    text-align: center;

    &:hover {
      border-color: rgba(255, 107, 107, 0.6);
      box-shadow: 0 20px 40px rgba(255, 107, 107, 0.1);
    }
  }
`;

const CardHeader = styled.div`
  margin-bottom: 1rem;
`;

const CardTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #00d4ff;
  margin-bottom: 0.5rem;
`;

const CardSubtitle = styled.p`
  color: #cccccc;
  font-size: 0.9rem;
  margin-bottom: 1rem;
`;

const CardContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const CardFooter = styled.div`
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
  justify-content: center;
`;

const Card = ({ 
  children, 
  variant = 'default', 
  className = '', 
  ...props 
}) => {
  return (
    <CardContainer
      className={`${variant} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      {...props}
    >
      {children}
    </CardContainer>
  );
};

Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Subtitle = CardSubtitle;
Card.Content = CardContent;
Card.Footer = CardFooter;

export default Card;

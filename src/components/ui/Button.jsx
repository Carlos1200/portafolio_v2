import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ButtonContainer = styled(motion.button)`
  background: linear-gradient(45deg, #00d4ff, #0099cc);
  border: none;
  border-radius: 8px;
  color: #ffffff;
  font-weight: 600;
  font-size: 1rem;
  padding: 0.75rem 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  text-transform: uppercase;
  letter-spacing: 1px;

  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(0, 212, 255, 0.3);
    
    &:before {
      left: 100%;
    }
  }

  &:active {
    transform: translateY(0);
  }

  &.secondary {
    background: transparent;
    border: 2px solid #00d4ff;
    color: #00d4ff;

    &:hover {
      background: rgba(0, 212, 255, 0.1);
      box-shadow: 0 10px 20px rgba(0, 212, 255, 0.2);
    }
  }

  &.danger {
    background: linear-gradient(45deg, #ff6b6b, #ee5a52);

    &:hover {
      box-shadow: 0 10px 20px rgba(255, 107, 107, 0.3);
    }
  }

  &.large {
    padding: 1rem 2rem;
    font-size: 1.2rem;
  }

  &.small {
    padding: 0.5rem 1rem;
    font-size: 0.9rem;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    
    &:hover {
      transform: none;
      box-shadow: none;
    }
  }
`;

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  disabled = false, 
  onClick, 
  type = 'button',
  ...props 
}) => {
  return (
    <ButtonContainer
      className={`${variant} ${size}`}
      disabled={disabled}
      onClick={onClick}
      type={type}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      {...props}
    >
      {children}
    </ButtonContainer>
  );
};

export default Button;

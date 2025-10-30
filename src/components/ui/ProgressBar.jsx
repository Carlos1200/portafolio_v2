import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ProgressBarContainer = styled.div`
  width: 100%;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  overflow: hidden;
  height: 8px;
  position: relative;
`;

const ProgressBarFill = styled(motion.div)`
  height: 100%;
  background: linear-gradient(90deg, #00d4ff, #0099cc);
  border-radius: 10px;
  position: relative;
  overflow: hidden;

  &:after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    animation: shimmer 2s infinite;
  }

  @keyframes shimmer {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(100%);
    }
  }
`;

const ProgressBarLabel = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const Label = styled.span`
  color: #ffffff;
  font-weight: 500;
`;

const Percentage = styled.span`
  color: #00d4ff;
  font-weight: 600;
`;

const ProgressBar = ({ 
  value = 0, 
  max = 100, 
  label = '', 
  showPercentage = true,
  animated = true 
}) => {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div>
      <ProgressBarLabel>
        <Label>{label}</Label>
        {showPercentage && <Percentage>{Math.round(percentage)}%</Percentage>}
      </ProgressBarLabel>
      <ProgressBarContainer>
        <ProgressBarFill
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ 
            duration: animated ? 1.5 : 0,
            ease: "easeOut"
          }}
        />
      </ProgressBarContainer>
    </div>
  );
};

export default ProgressBar;

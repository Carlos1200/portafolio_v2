import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Container, Section, Title, Text } from '../../styles/GlobalStyles';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';

const AboutContainer = styled(Section)`
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  position: relative;
`;

const AboutContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ProfileSection = styled.div`
  text-align: center;
`;

const ProfileImage = styled(motion.div)`
  width: 300px;
  height: 300px;
  margin: 0 auto 2rem;
  background: linear-gradient(45deg, #00d4ff, #0099cc, #4ecdc4);
  border-radius: 50%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 50px rgba(0, 212, 255, 0.3);
  overflow: hidden;

  &:before {
    content: '👨‍💻';
    font-size: 6rem;
    animation: float 3s ease-in-out infinite;
  }

  &:after {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: conic-gradient(transparent, rgba(0, 212, 255, 0.3), transparent);
    animation: rotate 4s linear infinite;
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  @keyframes rotate {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @media (max-width: 768px) {
    width: 250px;
    height: 250px;
    
    &:before {
      font-size: 4rem;
    }
  }
`;

const ProfileInfo = styled.div`
  text-align: left;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled(motion.div)`
  background: rgba(26, 26, 46, 0.6);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 8px;
  padding: 1rem;
  text-align: center;
  backdrop-filter: blur(10px);

  &:hover {
    border-color: rgba(0, 212, 255, 0.6);
    transform: translateY(-2px);
  }
`;

const StatNumber = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #00d4ff;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: #cccccc;
  font-size: 0.9rem;
`;

const AchievementBadges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2rem;
  justify-content: center;
`;

const Badge = styled(motion.div)`
  background: linear-gradient(45deg, #ff6b6b, #ee5a52);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);

  &.secondary {
    background: linear-gradient(45deg, #4ecdc4, #44a08d);
    box-shadow: 0 4px 15px rgba(78, 205, 196, 0.3);
  }

  &.tertiary {
    background: linear-gradient(45deg, #45b7d1, #96c93d);
    box-shadow: 0 4px 15px rgba(69, 183, 209, 0.3);
  }
`;

const About = () => {
  const [stats, setStats] = useState({
    projects: 0,
    experience: 0,
    skills: 0,
    clients: 0
  });

  useEffect(() => {
    const targetStats = {
      projects: 15,
      experience: 3,
      skills: 25,
      clients: 8
    };

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setStats({
        projects: Math.floor(targetStats.projects * progress),
        experience: Math.floor(targetStats.experience * progress),
        skills: Math.floor(targetStats.skills * progress),
        clients: Math.floor(targetStats.clients * progress)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setStats(targetStats);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, []);

  return (
    <AboutContainer>
      <Container>
        <Title>Player Info</Title>
        <AboutContent>
          <ProfileSection>
            <ProfileImage
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, type: "spring", stiffness: 200 }}
            />
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              style={{ fontSize: '1.5rem', color: '#00d4ff', marginBottom: '1rem' }}
            >
              Level 25 Developer
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              style={{ color: '#cccccc', fontSize: '1.1rem' }}
            >
              Passionate about creating amazing digital experiences
            </motion.p>
          </ProfileSection>

          <ProfileInfo>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Text>
                Welcome to my digital realm! I'm a passionate developer who loves crafting 
                beautiful and functional web experiences. With a background in modern web 
                technologies and a keen eye for design, I specialize in creating applications 
                that not only work flawlessly but also provide delightful user experiences.
              </Text>
              <Text>
                My journey in development started with curiosity and has evolved into a 
                full-fledged passion. I enjoy tackling complex problems, learning new 
                technologies, and collaborating with amazing teams to bring ideas to life.
              </Text>
            </motion.div>

            <StatsGrid>
              <StatCard
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
              >
                <StatNumber>{stats.projects}+</StatNumber>
                <StatLabel>Projects Completed</StatLabel>
              </StatCard>
              <StatCard
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
              >
                <StatNumber>{stats.experience}+</StatNumber>
                <StatLabel>Years Experience</StatLabel>
              </StatCard>
              <StatCard
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.4 }}
              >
                <StatNumber>{stats.skills}+</StatNumber>
                <StatLabel>Skills Mastered</StatLabel>
              </StatCard>
              <StatCard
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.6 }}
              >
                <StatNumber>{stats.clients}+</StatNumber>
                <StatLabel>Happy Clients</StatLabel>
              </StatCard>
            </StatsGrid>

            <AchievementBadges>
              <Badge
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.8 }}
              >
                🏆 React Master
              </Badge>
              <Badge
                className="secondary"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 2 }}
              >
                ⚡ Performance Expert
              </Badge>
              <Badge
                className="tertiary"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 2.2 }}
              >
                🎨 UI/UX Designer
              </Badge>
            </AchievementBadges>
          </ProfileInfo>
        </AboutContent>
      </Container>
    </AboutContainer>
  );
};

export default About;

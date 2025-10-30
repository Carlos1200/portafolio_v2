import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Container, Section, Title } from '../../styles/GlobalStyles';
import Card from '../ui/Card';

const ExperienceContainer = styled(Section)`
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  position: relative;
`;

const Timeline = styled.div`
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 0;

  &:before {
    content: '';
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 4px;
    background: linear-gradient(180deg, #00d4ff, #ff6b6b, #4ecdc4);
    transform: translateX(-50%);
    border-radius: 2px;

    @media (max-width: 768px) {
      left: 2rem;
    }
  }
`;

const TimelineItem = styled(motion.div)`
  position: relative;
  margin-bottom: 3rem;
  width: 100%;

  &:nth-child(odd) {
    .timeline-content {
      margin-left: 0;
      margin-right: 50%;
      text-align: right;

      @media (max-width: 768px) {
        margin-left: 4rem;
        margin-right: 0;
        text-align: left;
      }
    }
  }

  &:nth-child(even) {
    .timeline-content {
      margin-left: 50%;
      margin-right: 0;

      @media (max-width: 768px) {
        margin-left: 4rem;
        margin-right: 0;
      }
    }
  }
`;

const TimelineMarker = styled.div`
  position: absolute;
  left: 50%;
  top: 1rem;
  transform: translateX(-50%);
  width: 20px;
  height: 20px;
  background: linear-gradient(45deg, #00d4ff, #0099cc);
  border-radius: 50%;
  border: 4px solid #1a1a2e;
  z-index: 2;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);

  @media (max-width: 768px) {
    left: 2rem;
  }

  &:before {
    content: '';
    position: absolute;
    top: -4px;
    left: -4px;
    right: -4px;
    bottom: -4px;
    background: linear-gradient(45deg, #00d4ff, #ff6b6b, #4ecdc4);
    border-radius: 50%;
    z-index: -1;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% {
      transform: scale(1);
      opacity: 1;
    }
    50% {
      transform: scale(1.2);
      opacity: 0.7;
    }
  }
`;

const TimelineContent = styled(Card)`
  background: rgba(26, 26, 46, 0.9);
  border: 1px solid rgba(0, 212, 255, 0.3);
  padding: 2rem;
  position: relative;
  backdrop-filter: blur(10px);

  &:before {
    content: '';
    position: absolute;
    top: 50%;
    width: 0;
    height: 0;
    border: 15px solid transparent;
    transform: translateY(-50%);

    @media (max-width: 768px) {
      left: -30px;
      border-right-color: rgba(26, 26, 46, 0.9);
    }
  }

  &:nth-child(odd) &:before {
    right: -30px;
    border-left-color: rgba(26, 26, 46, 0.9);

    @media (max-width: 768px) {
      right: auto;
      left: -30px;
      border-left-color: transparent;
      border-right-color: rgba(26, 26, 46, 0.9);
    }
  }

  &:nth-child(even) &:before {
    left: -30px;
    border-right-color: rgba(26, 26, 46, 0.9);
  }
`;

const ExperienceHeader = styled.div`
  margin-bottom: 1rem;
`;

const ExperienceTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #00d4ff;
  margin-bottom: 0.5rem;
`;

const ExperienceCompany = styled.h4`
  font-size: 1.2rem;
  font-weight: 500;
  color: #ffffff;
  margin-bottom: 0.25rem;
`;

const ExperienceDate = styled.span`
  color: #cccccc;
  font-size: 0.9rem;
  font-weight: 500;
`;

const ExperienceDescription = styled.p`
  color: #cccccc;
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const ExperienceSkills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const SkillTag = styled.span`
  background: rgba(0, 212, 255, 0.2);
  color: #00d4ff;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
  border: 1px solid rgba(0, 212, 255, 0.3);
`;

const LevelBadge = styled.div`
  position: absolute;
  top: -10px;
  right: -10px;
  background: linear-gradient(45deg, #ff6b6b, #ee5a52);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
`;

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp Solutions',
      date: '2022 - Present',
      description: 'Leading frontend development initiatives, mentoring junior developers, and architecting scalable React applications. Implemented modern development practices and improved team productivity by 40%.',
      skills: ['React', 'TypeScript', 'Next.js', 'GraphQL', 'Jest', 'Storybook'],
      level: 'Level 25',
      achievements: [
        'Led migration of legacy codebase to modern React architecture',
        'Improved application performance by 60%',
        'Mentored 5 junior developers'
      ]
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'StartupXYZ',
      date: '2020 - 2022',
      description: 'Developed full-stack web applications using modern technologies. Built and maintained REST APIs, implemented responsive designs, and collaborated with cross-functional teams.',
      skills: ['React', 'Node.js', 'MongoDB', 'Express', 'AWS', 'Docker'],
      level: 'Level 20',
      achievements: [
        'Built 10+ production applications',
        'Reduced API response time by 50%',
        'Implemented CI/CD pipeline'
      ]
    },
    {
      id: 3,
      title: 'Frontend Developer',
      company: 'Digital Agency Pro',
      date: '2019 - 2020',
      description: 'Created responsive websites and web applications for various clients. Focused on user experience and modern web standards.',
      skills: ['JavaScript', 'Vue.js', 'HTML/CSS', 'SASS', 'Webpack', 'Git'],
      level: 'Level 15',
      achievements: [
        'Delivered 20+ client projects',
        'Achieved 95% client satisfaction',
        'Learned modern JavaScript frameworks'
      ]
    },
    {
      id: 4,
      title: 'Junior Web Developer',
      company: 'WebStudio Inc',
      date: '2018 - 2019',
      description: 'Started my professional journey in web development. Learned fundamental concepts and worked on small to medium projects.',
      skills: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'PHP', 'MySQL'],
      level: 'Level 10',
      achievements: [
        'Completed 15+ projects',
        'Learned version control with Git',
        'Built first responsive websites'
      ]
    }
  ];

  return (
    <ExperienceContainer>
      <Container>
        <Title>Campaign History</Title>
        
        <Timeline>
          {experiences.map((experience, index) => (
            <TimelineItem
              key={experience.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <TimelineMarker />
              <TimelineContent className="timeline-content">
                <LevelBadge>{experience.level}</LevelBadge>
                
                <ExperienceHeader>
                  <ExperienceTitle>{experience.title}</ExperienceTitle>
                  <ExperienceCompany>{experience.company}</ExperienceCompany>
                  <ExperienceDate>{experience.date}</ExperienceDate>
                </ExperienceHeader>

                <ExperienceDescription>
                  {experience.description}
                </ExperienceDescription>

                <ExperienceSkills>
                  {experience.skills.map(skill => (
                    <SkillTag key={skill}>{skill}</SkillTag>
                  ))}
                </ExperienceSkills>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Container>
    </ExperienceContainer>
  );
};

export default Experience;

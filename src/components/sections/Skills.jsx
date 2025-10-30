import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Container, Section, Title } from '../../styles/GlobalStyles';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';

const SkillsContainer = styled(Section)`
  background: linear-gradient(135deg, #0f3460 0%, #1a1a2e 50%, #16213e 100%);
  position: relative;
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const SkillCategory = styled(motion.div)`
  background: rgba(26, 26, 46, 0.8);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 12px;
  padding: 2rem;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(0, 212, 255, 0.6);
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0, 212, 255, 0.1);
  }
`;

const CategoryTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #00d4ff;
  margin-bottom: 1.5rem;
  text-align: center;
  position: relative;

  &:after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 50px;
    height: 2px;
    background: linear-gradient(90deg, #00d4ff, #ff6b6b);
  }
`;

const SkillItem = styled.div`
  margin-bottom: 1.5rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const SkillHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const SkillName = styled.span`
  color: #ffffff;
  font-weight: 500;
  font-size: 1rem;
`;

const SkillIcon = styled.span`
  font-size: 1.2rem;
  margin-right: 0.5rem;
`;

const SkillLevel = styled.span`
  color: #00d4ff;
  font-weight: 600;
  font-size: 0.9rem;
`;

const SkillTree = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 2rem;
`;

const SkillNode = styled(motion.div)`
  background: rgba(16, 16, 32, 0.8);
  border: 2px solid ${props => 
    props.level === 'master' ? 'rgba(0, 212, 255, 0.8)' :
    props.level === 'expert' ? 'rgba(78, 205, 196, 0.8)' :
    props.level === 'intermediate' ? 'rgba(255, 107, 107, 0.8)' :
    'rgba(69, 183, 209, 0.8)'
  };
  border-radius: 8px;
  padding: 1rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 10px 20px rgba(0, 212, 255, 0.2);
  }

  &:before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(45deg, #00d4ff, #ff6b6b, #4ecdc4);
    border-radius: 8px;
    z-index: -1;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover:before {
    opacity: 1;
  }
`;

const SkillNodeIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 0.5rem;
`;

const SkillNodeName = styled.div`
  color: #ffffff;
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
`;

const SkillNodeLevel = styled.div`
  color: ${props => 
    props.level === 'master' ? '#00d4ff' :
    props.level === 'expert' ? '#4ecdc4' :
    props.level === 'intermediate' ? '#ff6b6b' :
    '#45b7d1'
  };
  font-size: 0.8rem;
  font-weight: 500;
  text-transform: uppercase;
`;

const Skills = () => {
  const [animatedSkills, setAnimatedSkills] = useState({});

  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: '🎨',
      skills: [
        { name: 'React', level: 95, icon: '⚛️' },
        { name: 'JavaScript', level: 90, icon: '🟨' },
        { name: 'TypeScript', level: 85, icon: '🔷' },
        { name: 'HTML/CSS', level: 95, icon: '🌐' },
        { name: 'Vue.js', level: 80, icon: '💚' },
        { name: 'SASS/SCSS', level: 85, icon: '💅' }
      ]
    },
    {
      title: 'Backend Development',
      icon: '⚙️',
      skills: [
        { name: 'Node.js', level: 90, icon: '🟢' },
        { name: 'Python', level: 85, icon: '🐍' },
        { name: 'Express.js', level: 88, icon: '🚀' },
        { name: 'MongoDB', level: 82, icon: '🍃' },
        { name: 'PostgreSQL', level: 80, icon: '🐘' },
        { name: 'REST APIs', level: 92, icon: '🔗' }
      ]
    },
    {
      title: 'Tools & Technologies',
      icon: '🛠️',
      skills: [
        { name: 'Git', level: 90, icon: '📚' },
        { name: 'Docker', level: 75, icon: '🐳' },
        { name: 'AWS', level: 70, icon: '☁️' },
        { name: 'Webpack', level: 80, icon: '📦' },
        { name: 'Figma', level: 85, icon: '🎨' },
        { name: 'VS Code', level: 95, icon: '💻' }
      ]
    }
  ];

  const skillNodes = [
    { name: 'React', icon: '⚛️', level: 'master' },
    { name: 'Node.js', icon: '🟢', level: 'master' },
    { name: 'JavaScript', icon: '🟨', level: 'expert' },
    { name: 'TypeScript', icon: '🔷', level: 'expert' },
    { name: 'Python', icon: '🐍', level: 'expert' },
    { name: 'Vue.js', icon: '💚', level: 'intermediate' },
    { name: 'MongoDB', icon: '🍃', level: 'intermediate' },
    { name: 'Docker', icon: '🐳', level: 'intermediate' },
    { name: 'AWS', icon: '☁️', level: 'beginner' },
    { name: 'GraphQL', icon: '🔮', level: 'beginner' }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedSkills(prev => ({
        ...prev,
        animated: true
      }));
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SkillsContainer>
      <Container>
        <Title>Abilities & Powers</Title>

        <SkillsGrid>
          {skillCategories.map((category, categoryIndex) => (
            <SkillCategory
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.2 }}
            >
              <CategoryTitle>
                {category.icon} {category.title}
              </CategoryTitle>
              
              {category.skills.map((skill, skillIndex) => (
                <SkillItem key={skill.name}>
                  <SkillHeader>
                    <div>
                      <SkillIcon>{skill.icon}</SkillIcon>
                      <SkillName>{skill.name}</SkillName>
                    </div>
                    <SkillLevel>{skill.level}%</SkillLevel>
                  </SkillHeader>
                  <ProgressBar
                    value={skill.level}
                    max={100}
                    animated={animatedSkills.animated}
                  />
                </SkillItem>
              ))}
            </SkillCategory>
          ))}
        </SkillsGrid>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <CategoryTitle style={{ marginTop: '3rem', marginBottom: '2rem' }}>
            🎯 Skill Tree
          </CategoryTitle>
          
          <SkillTree>
            {skillNodes.map((skill, index) => (
              <SkillNode
                key={skill.name}
                level={skill.level}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <SkillNodeIcon>{skill.icon}</SkillNodeIcon>
                <SkillNodeName>{skill.name}</SkillNodeName>
                <SkillNodeLevel level={skill.level}>
                  {skill.level}
                </SkillNodeLevel>
              </SkillNode>
            ))}
          </SkillTree>
        </motion.div>
      </Container>
    </SkillsContainer>
  );
};

export default Skills;

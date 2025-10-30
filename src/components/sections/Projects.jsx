import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Container, Section, Title } from '../../styles/GlobalStyles';
import Card from '../ui/Card';
import Button from '../ui/Button';

const ProjectsContainer = styled(Section)`
  background: linear-gradient(135deg, #16213e 0%, #0f3460 50%, #1a1a2e 100%);
  position: relative;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const ProjectImage = styled.div`
  width: 100%;
  height: 200px;
  background: linear-gradient(45deg, #00d4ff, #0099cc);
  border-radius: 8px;
  margin-bottom: 1rem;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);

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

  &:hover:before {
    left: 100%;
  }
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1rem 0;
`;

const TechTag = styled.span`
  background: rgba(0, 212, 255, 0.2);
  color: #00d4ff;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
  border: 1px solid rgba(0, 212, 255, 0.3);
`;

const ProjectActions = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const FilterButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const FilterButton = styled.button`
  background: ${props => props.active ? 'linear-gradient(45deg, #00d4ff, #0099cc)' : 'transparent'};
  border: 2px solid #00d4ff;
  color: ${props => props.active ? '#ffffff' : '#00d4ff'};
  padding: 0.5rem 1rem;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;

  &:hover {
    background: linear-gradient(45deg, #00d4ff, #0099cc);
    color: #ffffff;
    transform: translateY(-2px);
  }
`;

const QuestStatus = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: ${props => 
    props.status === 'completed' ? 'linear-gradient(45deg, #4ecdc4, #44a08d)' :
    props.status === 'in-progress' ? 'linear-gradient(45deg, #ff6b6b, #ee5a52)' :
    'linear-gradient(45deg, #45b7d1, #96c93d)'
  };
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with modern UI, payment integration, and admin dashboard.',
      image: '🛒',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
      status: 'completed',
      category: 'fullstack',
      demo: '#',
      code: '#'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates and team collaboration features.',
      image: '📋',
      tech: ['Vue.js', 'Express', 'Socket.io', 'PostgreSQL'],
      status: 'completed',
      category: 'fullstack',
      demo: '#',
      code: '#'
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'A beautiful weather dashboard with location-based forecasts and interactive charts.',
      image: '🌤️',
      tech: ['React', 'Chart.js', 'OpenWeather API', 'CSS3'],
      status: 'completed',
      category: 'frontend',
      demo: '#',
      code: '#'
    },
    {
      id: 4,
      title: 'Social Media Analytics',
      description: 'Analytics platform for social media metrics with data visualization and reporting.',
      image: '📊',
      tech: ['Next.js', 'Python', 'D3.js', 'AWS'],
      status: 'in-progress',
      category: 'fullstack',
      demo: '#',
      code: '#'
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description: 'A responsive portfolio website with smooth animations and modern design.',
      image: '💼',
      tech: ['React', 'Framer Motion', 'Styled Components'],
      status: 'completed',
      category: 'frontend',
      demo: '#',
      code: '#'
    },
    {
      id: 6,
      title: 'API Gateway Service',
      description: 'Microservices API gateway with authentication, rate limiting, and load balancing.',
      image: '🔗',
      tech: ['Node.js', 'Express', 'Redis', 'Docker', 'Kubernetes'],
      status: 'completed',
      category: 'backend',
      demo: '#',
      code: '#'
    }
  ];

  const categories = [
    { key: 'all', label: 'All Quests' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'backend', label: 'Backend' },
    { key: 'fullstack', label: 'Full Stack' }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <ProjectsContainer>
      <Container>
        <Title>Completed Quests</Title>
        
        <FilterButtons>
          {categories.map(category => (
            <FilterButton
              key={category.key}
              active={filter === category.key}
              onClick={() => setFilter(category.key)}
            >
              {category.label}
            </FilterButton>
          ))}
        </FilterButtons>

        <ProjectsGrid>
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="quest-card">
                <QuestStatus status={project.status}>
                  {project.status === 'completed' ? '✅ Completed' :
                   project.status === 'in-progress' ? '🔄 In Progress' : '📋 Planned'}
                </QuestStatus>
                
                <Card.Header>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Subtitle>{project.description}</Card.Subtitle>
                </Card.Header>

                <ProjectImage>
                  {project.image}
                </ProjectImage>

                <TechStack>
                  {project.tech.map(tech => (
                    <TechTag key={tech}>{tech}</TechTag>
                  ))}
                </TechStack>

                <Card.Footer>
                  <Button size="small" as="a" href={project.demo} target="_blank">
                    Live Demo
                  </Button>
                  <Button size="small" variant="secondary" as="a" href={project.code} target="_blank">
                    View Code
                  </Button>
                </Card.Footer>
              </Card>
            </motion.div>
          ))}
        </ProjectsGrid>
      </Container>
    </ProjectsContainer>
  );
};

export default Projects;

import { useParams, useNavigate } from 'react-router-dom'
import { Box, Container, Text, Image, Button, HStack, Badge, List } from '@chakra-ui/react'
import { projects } from '../data/projects'
import ProjectGallery from '../components/ProjectGallery'

const ProjectPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = projects.find(p => p.id === id)

  if (!project) {
    return (
      <Container py={12}>
        <Text>Project not found.</Text>
        <Button mt={4} onClick={() => navigate('/')}>Back to Home</Button>
      </Container>
    )
  }

  const hasGallery = project.gallery?.length > 0

  // The app shell clips overflow, so the page scrolls inside its own box.
  return (
    <Box h="100%" overflowY="auto">
      <Container maxW="container.lg" py={12}>
        <Button variant="ghost" mb={6} onClick={() => navigate('/')}>← Back</Button>
        <Text fontSize="3xl" fontWeight="bold" mb={2}>{project.title}</Text>
        <HStack mb={6}>
          {project.techStack.map(tech => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </HStack>
        {!hasGallery && (
          <Image src={project.thumbnail} alt={project.title} borderRadius="md" mb={6} />
        )}
        {Array.isArray(project.fullDescription) ? (
          <List.Root gap={2} ps={5}>
            {project.fullDescription.map((point, i) => (
              <List.Item key={i}>{point}</List.Item>
            ))}
          </List.Root>
        ) : (
          <Text fontSize="md">{project.fullDescription}</Text>
        )}
        {project.link && (
          <Button mt={8} as="a" href={project.link} target="_blank" rel="noopener noreferrer">
            View on GitHub
          </Button>
        )}
        {hasGallery && (
          <Box mt={12}>
            <ProjectGallery sections={project.gallery} />
          </Box>
        )}
      </Container>
    </Box>
  )
}

export default ProjectPage

import NextLink from 'next/link'
import {
  Heading,
  SimpleGrid,
  Divider,
  Button,
  useColorModeValue,
  Box,
  Text,
  Center,
  VStack
} from '@chakra-ui/react'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import { WorkGridItem } from '../components/grid-item'
import { IoLogoGithub } from 'react-icons/io5'

const Projects = ({ mainProjects, oldProjects }) => {
  const colorScheme = useColorModeValue('blue', 'red')

  return (
    <Layout title="Portfolio">
      <Box>
        <Heading as="h3" fontSize={20} my={4}>
          Projects
        </Heading>

        {mainProjects.length === 0 ? (
          <Center py={16}>
            <Text color="gray.500">No projects yet.</Text>
          </Center>
        ) : (
          <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} gap={{ base: 10, md: 8 }}>
            {mainProjects.map((project, i) => (
              <Section key={project.id} delay={0.1 + i * 0.05}>
                <WorkGridItem
                  id={project.slug}
                  title={project.title}
                  thumbnail={project.thumbnail_url}
                >
                  {/* {project.description} */}
                </WorkGridItem>
              </Section>
            ))}
          </SimpleGrid>
        )}

        {oldProjects.length > 0 && (
          <>
            <Section delay={0.3}>
              <Divider my={6} />
              <Heading as="h3" fontSize={20} mb={4}>
                Old Projects
              </Heading>
            </Section>
            <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} gap={6}>
              {oldProjects.map((project, i) => (
                <Section key={project.id} delay={0.1 + i * 0.05}>
                  <WorkGridItem
                    id={project.slug}
                    title={project.title}
                    thumbnail={project.thumbnail_url}
                  >
                    {project.description}
                  </WorkGridItem>
                </Section>
              ))}
            </SimpleGrid>
          </>
        )}

        <Box textAlign="center" my={6}>
          <Button
            as={NextLink}
            href="https://github.com/imadbenmadi"
            target="_blank"
            scroll={false}
            rightIcon={<IoLogoGithub />}
            colorScheme={colorScheme}
          >
            View All on GitHub
          </Button>
        </Box>
      </Box>
    </Layout>
  )
}

export default Projects

export async function getStaticProps() {
  const { loadContent, staticProps } = await import('../lib/content')
  const { projects } = await loadContent()
  return staticProps({
    mainProjects: projects.filter(p => p.category === 'main'),
    oldProjects: projects.filter(p => p.category === 'old')
  })
}

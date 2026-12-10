import {
  Box,
  Badge,
  Link,
  List,
  ListItem,
  Text,
  SimpleGrid
} from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { IoLogoGithub } from 'react-icons/io5'
import { Title, WorkImage, Meta } from '../../components/project'
import RichTextDisplay from '../../components/editor/RichTextDisplay'
import Layout from '../../components/layouts/article'
import ProjectVideo from '../../components/ProjectVideo'

export default function DynamicProject({ project }) {
  if (!project) {
    return (
      <Layout title="Not Found">
        <Box maxW="4xl" mx="auto" my={6}>
          <Text>Project not found.</Text>
        </Box>
      </Layout>
    )
  }

  return (
    <Layout title={project.title}>
      <Box maxW="4xl" mx="auto" my={6}>
        <Title>
          {project.title}
          {project.year && <Badge ml={2}>{project.year}</Badge>}
        </Title>

        <ProjectVideo
          url={project.video_url}
          poster={project.thumbnail_url}
          title={project.title}
        />

        {project.description && (
          <RichTextDisplay content={project.description} />
        )}

        <List ml={4} my={4}>
          {project.live_url && (
            <ListItem>
              <Meta>Live:</Meta>
              <Link href={project.live_url} target="_blank">
                {project.live_url} <ExternalLinkIcon mx="2px" />
              </Link>
            </ListItem>
          )}
          {project.github_url && (
            <ListItem>
              <Meta>GitHub:</Meta>
              <Link href={project.github_url} target="_blank">
                {project.github_url} <ExternalLinkIcon mx="2px" />
              </Link>
            </ListItem>
          )}
          {project.tech_stack && project.tech_stack.length > 0 && (
            <ListItem>
              <Meta>Stack:</Meta>
              <span>{project.tech_stack.join(', ')}</span>
            </ListItem>
          )}
        </List>

        {project.thumbnail_url && (
          <WorkImage src={project.thumbnail_url} alt={project.title} />
        )}

        {Array.isArray(project.images) &&
          project.images.map((img, i) => (
            <WorkImage
              key={i}
              src={img}
              alt={`${project.title} screenshot ${i + 1}`}
            />
          ))}
      </Box>
    </Layout>
  )
}

export async function getStaticPaths() {
  const { loadContent, IS_STATIC_EXPORT } = await import('../../lib/content')
  const { projects } = await loadContent()
  return {
    paths: projects.map(p => ({ params: { slug: p.slug } })),
    // On Vercel, projects added later in the dashboard render on first visit.
    fallback: IS_STATIC_EXPORT ? false : 'blocking'
  }
}

export async function getStaticProps({ params }) {
  const { loadContent, staticProps } = await import('../../lib/content')
  const { projects } = await loadContent()
  const project = projects.find(p => p.slug === params.slug)
  if (!project) return { notFound: true, revalidate: 60 }
  return staticProps({ project })
}

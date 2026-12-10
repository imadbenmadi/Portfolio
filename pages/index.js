import NextLink from 'next/link'
import {
  Heading,
  Box,
  Button,
  IconButton,
  useColorModeValue,
  List,
  ListItem,
  Wrap,
  WrapItem,
  HStack,
  Text,
  Image,
  Badge,
  Center,
  Grid
} from '@chakra-ui/react'
import { ChevronRightIcon, DownloadIcon } from '@chakra-ui/icons'
import RichTextDisplay from '../components/editor/RichTextDisplay'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import { IoLogoInstagram, IoLogoGithub, IoLogoLinkedin } from 'react-icons/io5'
import { MdEmail } from 'react-icons/md'
import NextImage from 'next/image'

import {
  SKILL_CATEGORIES,
  CATEGORY_BY_VALUE,
  BUILTIN_ICON_BY_VALUE
} from '../lib/skillsMeta'

function SkillsPreview({ skills }) {
  const cardBg = useColorModeValue('whiteAlpha.500', 'whiteAlpha.200')
  const pillBg = useColorModeValue('white', 'gray.700')
  const pillBorder = useColorModeValue('gray.200', 'gray.600')

  if (!skills || skills.length === 0) return null

  const PRIORITY_CATEGORIES = ['data', 'cloud', 'devops']

  const groups = SKILL_CATEGORIES.map(cat => ({
    cat,
    items: skills.filter(s => s.category === cat.value)
  }))
    .filter(g => g.items.length > 0)
    .sort((a, b) => {
      const ai = PRIORITY_CATEGORIES.indexOf(a.cat.value)
      const bi = PRIORITY_CATEGORIES.indexOf(b.cat.value)
      const ap = ai === -1 ? Infinity : ai
      const bp = bi === -1 ? Infinity : bi
      return ap - bp
    })

  return (
    <Section delay={0.2}>
      <Heading as="h3" variant="section-title">
        Skills
      </Heading>
      <Box>
        {groups.map(({ cat, items }) => (
          <Box
            key={cat.value}
            bg={cardBg}
            borderRadius="xl"
            p={4}
            mb={4}
            textAlign="center"
          >
            <Heading as="h4" size="sm" mb={3}>
              <Badge
                colorScheme={
                  (CATEGORY_BY_VALUE[cat.value] || cat).color || 'gray'
                }
                fontSize="sm"
                px={2}
                py={0.5}
                borderRadius="md"
                variant="subtle"
              >
                {(CATEGORY_BY_VALUE[cat.value] || cat).label || cat.label}
              </Badge>
            </Heading>
            <Wrap justify="center" spacing={2}>
              {items.map(skill => (
                <WrapItem key={skill.id}>
                  <HStack
                    bg={pillBg}
                    border="1px"
                    borderColor={pillBorder}
                    borderRadius="lg"
                    px={3}
                    py={1.5}
                    spacing={2}
                  >
                    {skill.icon_name &&
                    BUILTIN_ICON_BY_VALUE[skill.icon_name] ? (
                      <Box
                        as={BUILTIN_ICON_BY_VALUE[skill.icon_name].Icon}
                        boxSize="18px"
                      />
                    ) : (
                      skill.icon_url && (
                        <Image
                          src={skill.icon_url}
                          alt={skill.name}
                          boxSize="18px"
                          objectFit="contain"
                        />
                      )
                    )}
                    <Text fontSize="sm">{skill.name}</Text>
                  </HStack>
                </WrapItem>
              ))}
            </Wrap>
          </Box>
        ))}
        <Box textAlign="center" mt={2}>
          <Button
            as={NextLink}
            href="/skills"
            size="sm"
            variant="ghost"
            rightIcon={<ChevronRightIcon />}
          >
            View all skills
          </Button>
        </Box>
      </Box>
    </Section>
  )
}

function TimelineItem({ item, isLast }) {
  const cardBg = useColorModeValue('white', 'gray.800')
  const borderColor = useColorModeValue('gray.200', 'gray.600')
  const dotBg = useColorModeValue('teal.400', 'teal.300')
  const lineBg = useColorModeValue('gray.200', 'gray.600')
  const companyColor = useColorModeValue('teal.600', 'teal.300')

  return (
    <Box display="flex" gap={0}>
      {/* Timeline axis */}
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        mr={5}
        flexShrink={0}
      >
        {/* Dot */}
        <Box
          w="14px"
          h="14px"
          borderRadius="full"
          bg={dotBg}
          mt="6px"
          flexShrink={0}
          zIndex={1}
          boxShadow={`0 0 0 3px ${useColorModeValue('#e2e8f0', '#4a5568')}`}
        />
        {/* Line */}
        {!isLast && <Box w="2px" flex={1} bg={lineBg} mt={1} />}
      </Box>

      {/* Card */}
      <Box
        flex={1}
        bg={cardBg}
        border="1px"
        borderColor={borderColor}
        borderRadius="xl"
        p={5}
        mb={isLast ? 0 : 6}
        shadow="sm"
        _hover={{
          shadow: 'md',
          transform: 'translateY(-1px)',
          transition: 'all 0.2s'
        }}
        transition="all 0.2s"
      >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="flex-start"
          flexWrap="wrap"
          gap={2}
        >
          <Box>
            <Heading size="sm" mb={1}>
              {item.role}
            </Heading>
            <Text fontWeight="semibold" color={companyColor} fontSize="sm">
              {item.company}
            </Text>
            {item.location && (
              <Text fontSize="xs" color="gray.500" mt={0.5}>
                {item.location}
              </Text>
            )}
          </Box>
          <Badge
            colorScheme="teal"
            variant="subtle"
            fontSize="xs"
            px={2}
            py={1}
            borderRadius="md"
            flexShrink={0}
          >
            {item.start_date}
            {item.end_date ? ` – ${item.end_date}` : ' – Present'}
          </Badge>
        </Box>

        {item.description && (
          <Box mt={3}>
            <RichTextDisplay content={item.description} />
          </Box>
        )}
      </Box>
    </Box>
  )
}

const CV_FALLBACK =
  'https://github.com/imadbenmadi/CV/releases/latest/download/Imed_Benmadi_CV.pdf'

function contactLinks(hp) {
  const email = hp.email || 'benmadi.imed@gmail.com'
  return [
    { href: `mailto:${email}`, icon: MdEmail, label: email },
    {
      href: hp.github_url || 'https://github.com/imadbenmadi',
      icon: IoLogoGithub,
      label: 'GitHub'
    },
    {
      href:
        hp.linkedin_url ||
        'https://www.linkedin.com/in/imed-eddine-b-4b5a72236/',
      icon: IoLogoLinkedin,
      label: 'LinkedIn'
    },
    hp.instagram_url && {
      href: hp.instagram_url,
      icon: IoLogoInstagram,
      label: 'Instagram'
    }
  ].filter(Boolean)
}

const Page = ({ homepage, skills, experiences, education }) => {
  const hp = homepage || {}
  const colorScheme = useColorModeValue('blue', 'red')
  const borderColor = useColorModeValue('gray.800', 'whiteAlpha.900')
  const subtle = useColorModeValue('gray.600', 'gray.400')
  const links = contactLinks(hp)

  return (
    <Layout>
      <Grid
        templateColumns={{ base: '1fr', md: 'minmax(0, 1fr) auto' }}
        gap={{ base: 6, md: 12 }}
        alignItems="center"
        mt={{ base: 6, md: 10 }}
        mb={{ base: 8, md: 14 }}
      >
        <Box order={{ base: 2, md: 1 }}>
          <Heading
            as="h2"
            variant="page-title"
            fontSize={{ base: '3xl', md: '4xl', xl: '5xl' }}
          >
            {hp.name || 'Imed Benmadi'}
          </Heading>
          <Text fontSize={{ base: 'md', md: 'xl' }} color={subtle} mt={1}>
            {hp.title || 'Application Developer'}
          </Text>

          <Box mt={5} fontSize={{ md: 'lg' }} maxW="65ch">
            {hp.bio && <RichTextDisplay content={hp.bio} />}
            {hp.bio2 && <RichTextDisplay content={hp.bio2} />}
          </Box>

          <Wrap spacing={3} mt={6}>
            <WrapItem>
              <Button
                as="a"
                href={hp.cv_url || CV_FALLBACK}
                target="_blank"
                rel="noopener noreferrer"
                colorScheme={colorScheme}
                leftIcon={<DownloadIcon />}
              >
                Download CV
              </Button>
            </WrapItem>
            <WrapItem>
              <Button
                as={NextLink}
                href="/projects"
                scroll={false}
                variant="outline"
                colorScheme={colorScheme}
                rightIcon={<ChevronRightIcon />}
              >
                See my projects
              </Button>
            </WrapItem>
          </Wrap>

          <HStack spacing={1} mt={4}>
            {links.map(l => (
              <IconButton
                key={l.label}
                as="a"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                icon={<l.icon />}
                variant="ghost"
                fontSize="22px"
              />
            ))}
          </HStack>
        </Box>

        <Center order={{ base: 1, md: 2 }}>
          <Box
            borderColor={borderColor}
            borderWidth={2}
            borderStyle="solid"
            boxSize={{ base: '160px', md: '220px', xl: '260px' }}
            position="relative"
            borderRadius="full"
            overflow="hidden"
          >
            <NextImage
              src={hp.profile_image_url || '/images/imad.jpg'}
              alt={hp.name || 'Imed Benmadi'}
              fill
              sizes="260px"
              style={{ objectFit: 'cover' }}
              priority
            />
          </Box>
        </Center>
      </Grid>

      <Grid
        templateColumns={{ base: '1fr', lg: 'minmax(0, 3fr) minmax(0, 2fr)' }}
        gap={{ base: 0, lg: 10 }}
        alignItems="start"
      >
        <Box>
          <Section delay={0.15}>
            <Heading as="h3" variant="section-title">
              Experience
            </Heading>
            {!experiences || experiences.length === 0 ? (
              <Text color="gray.500" py={8} textAlign="center">
                No experiences added yet.
              </Text>
            ) : (
              experiences.map((item, i) => (
                <TimelineItem
                  key={item.id}
                  item={item}
                  isLast={i === experiences.length - 1}
                />
              ))
            )}
          </Section>

          {education && education.length > 0 && (
            <Section delay={0.25}>
              <Heading as="h3" variant="section-title" mt={8}>
                Education
              </Heading>
              {education.map((item, i) => (
                <TimelineItem
                  key={item.id}
                  item={{
                    role: item.degree + (item.field ? ` in ${item.field}` : ''),
                    company: item.institution,
                    location: null,
                    start_date: item.start_date,
                    end_date: item.end_date,
                    description: item.description
                  }}
                  isLast={i === education.length - 1}
                />
              ))}
            </Section>
          )}
        </Box>

        <Box position={{ lg: 'sticky' }} top={{ lg: 20 }} mt={{ base: 8, lg: 0 }}>
          <SkillsPreview skills={skills} />

          <Section delay={0.3}>
            <Heading as="h3" variant="section-title">
              Contact
            </Heading>
            <List spacing={1}>
              {links.map(l => (
                <ListItem key={l.label}>
                  <Button
                    as="a"
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                    colorScheme={colorScheme}
                    leftIcon={<l.icon />}
                  >
                    {l.label}
                  </Button>
                </ListItem>
              ))}
            </List>
          </Section>
        </Box>
      </Grid>
    </Layout>
  )
}

export default Page

export async function getStaticProps() {
  const { loadContent, staticProps } = await import('../lib/content')
  const { homepage, skills, experiences, education } = await loadContent()
  return staticProps({ homepage, skills, experiences, education })
}

import NextLink from 'next/link'
import Image from 'next/image'
import {
  Box,
  Text,
  LinkBox,
  LinkOverlay,
  Center,
  useColorModeValue
} from '@chakra-ui/react'
import { Global } from '@emotion/react'

export const GridItem = ({ children, href, title, thumbnail }) => (
  <Box w="100%" textAlign="center">
    <LinkBox cursor="pointer">
      <Image
        src={thumbnail}
        alt={title}
        style={{ borderRadius: '12px' }}
        className="grid-item-thumbnail"
        placeholder="blur"
        loading="lazy"
      />
      <LinkOverlay href={href} target="_blank">
        <Text mt={2}>{title}</Text>
      </LinkOverlay>
      <Text fontSize={14}>{children}</Text>
    </LinkBox>
  </Box>
)

// Projects without screenshots get a card with the title's short name
// (the part before the colon), so the grid stays even.
const ThumbnailPlaceholder = ({ title }) => {
  const bg = useColorModeValue(
    'linear(to-br, teal.100, blue.100)',
    'linear(to-br, teal.700, gray.700)'
  )
  return (
    <Center
      bgGradient={bg}
      borderRadius="12px"
      aspectRatio={16 / 10}
      w="100%"
      px={4}
    >
      <Text fontSize="2xl" fontWeight="bold" letterSpacing="tight">
        {String(title || '').split(':')[0]}
      </Text>
    </Center>
  )
}

export const WorkGridItem = ({
  children,
  category = 'projects',
  id,
  title,
  thumbnail
}) => {
  // Static imports are objects; DB URLs are plain strings
  const isStaticImport = thumbnail && typeof thumbnail === 'object'

  return (
    <Box w="100%" textAlign="center">
      <LinkBox
        as={NextLink}
        href={`/${category}/${id}`}
        scroll={false}
        cursor="pointer"
      >
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt={title}
            style={{ borderRadius: '12px' }}
            className="grid-item-thumbnail"
            {...(isStaticImport
              ? { placeholder: 'blur' }
              : { width: 800, height: 500 })}
          />
        ) : (
          <ThumbnailPlaceholder title={title} />
        )}
        <LinkOverlay as="div" href={`/${category}/${id}`}>
          <Text mt={2} fontSize={20}>
            {title}
          </Text>
        </LinkOverlay>
        <Text fontSize={14}>{children}</Text>
      </LinkBox>
    </Box>
  )
}

export const GridItemStyle = () => (
  <Global
    styles={`
      .grid-item-thumbnail {
        border-radius: 12px;
      }
    `}
  />
)

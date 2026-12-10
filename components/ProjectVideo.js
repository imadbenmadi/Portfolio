import { AspectRatio, Box } from '@chakra-ui/react'

// Turns a YouTube/Vimeo page link into its embeddable player URL.
function embedUrl(url) {
  const yt = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  )
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`
  return null
}

const ProjectVideo = ({ url, poster, title }) => {
  if (!url) return null
  const embed = embedUrl(url)

  return (
    <Box my={6} borderRadius="lg" overflow="hidden" shadow="md">
      <AspectRatio ratio={16 / 9}>
        {embed ? (
          <iframe
            src={embed}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ border: 0 }}
          />
        ) : (
          <video
            src={url}
            poster={poster || undefined}
            controls
            preload="metadata"
            playsInline
            style={{ background: '#000' }}
          />
        )}
      </AspectRatio>
    </Box>
  )
}

export default ProjectVideo

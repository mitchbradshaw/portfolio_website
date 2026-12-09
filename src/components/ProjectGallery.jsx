import { Box, Heading, Image, SimpleGrid, Stack, Text } from '@chakra-ui/react'

// One gallery item: an image (opens full size in a new tab) or a video, with an optional caption.
const MediaItem = ({ item }) => (
  <Box as="figure" m={0}>
    {item.type === 'video' ? (
      <video
        src={item.src}
        poster={item.poster}
        controls={!item.loop}
        autoPlay={item.loop}
        loop={item.loop}
        muted
        playsInline
        preload="metadata"
        style={{ display: 'block', width: '100%', borderRadius: '6px' }}
      />
    ) : (
      <a href={item.src} target="_blank" rel="noopener noreferrer">
        <Image src={item.src} alt={item.caption ?? ''} w="full" borderRadius="md" loading="lazy" />
      </a>
    )}
    {item.caption && (
      <Text as="figcaption" fontSize="sm" color="fg.muted" mt={2}>
        {item.caption}
      </Text>
    )}
  </Box>
)

// Sections of media: { title?, description?, columns?, items } (see src/data/projects.js).
const ProjectGallery = ({ sections }) => (
  <Stack gap={12}>
    {sections.map((section, i) => (
      <Box as="section" key={section.title ?? i}>
        {section.title && (
          <Heading as="h2" size="lg" mb={section.description ? 1 : 4}>
            {section.title}
          </Heading>
        )}
        {section.description && (
          <Text color="fg.muted" mb={4}>
            {section.description}
          </Text>
        )}
        <SimpleGrid columns={section.columns ?? { base: 1, md: 2 }} gap={6}>
          {section.items.map((item) => (
            <MediaItem key={item.src} item={item} />
          ))}
        </SimpleGrid>
      </Box>
    ))}
  </Stack>
)

export default ProjectGallery

import React from 'react'
import { Box, Flex, SimpleGrid } from '@chakra-ui/react'
import GlassCard from './components/GlassCard'
import ProfileCard from './components/ProfileCard'

export default function App() {
  return (
    <Box
      minH="100vh"
      bgGradient="linear(to-br, teal.700, purple.800)"
      position="relative"
      overflow="hidden"
    >
      <Box
        position="absolute"
        top="-20%"
        left="-10%"
        w="60vh"
        h="60vh"
        bgGradient="radial(circle at 50% 50%, rgba(255,255,255,0.18), transparent 60%)"
        filter="blur(60px)"
        pointerEvents="none"
      />

      <Flex align="center" justify="center" minH="100vh" p={{ base: 4, md: 10 }}>
        <Box w="full" maxW="1200px">
          <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing={{ base: 4, md: 8 }}>
            {[
              { name: 'Ava Winters', location: 'Portland, OR, USA', title: 'Product Designer and Illustrator', avatar: 'https://i.pravatar.cc/120?img=21' },
              { name: 'Liam Brooks', location: 'Austin, TX, USA', title: 'Frontend Engineer and UI Enthusiast', avatar: 'https://i.pravatar.cc/120?img=11' },
              { name: 'Maya Chen', location: 'San Diego, CA, USA', title: 'Artist, Educator, Creative Director', avatar: 'https://i.pravatar.cc/120?img=36' },
              { name: 'Noah Patel', location: 'Toronto, ON, Canada', title: 'UX Researcher and Writer', avatar: 'https://i.pravatar.cc/120?img=49' },
              { name: 'Zoe Park', location: 'Seoul, South Korea', title: 'Visual Designer and Content Creator', avatar: 'https://i.pravatar.cc/120?img=3' },
              { name: 'Ethan Miles', location: 'London, UK', title: 'Developer Advocate and Speaker', avatar: 'https://i.pravatar.cc/120?img=41' },
              { name: 'Isla Rivera', location: 'Madrid, Spain', title: 'Subject Matter Expert Writer', avatar: 'https://i.pravatar.cc/120?img=7' },
            ].map((p, idx) => (
              <ProfileCard key={idx} {...p} />
            ))}
          </SimpleGrid>
        </Box>
      </Flex>
    </Box>
  )
}
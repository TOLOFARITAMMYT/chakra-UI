import React from 'react'
import { Box, Flex } from '@chakra-ui/react'
import GlassCard from './components/GlassCard'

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

      <Flex align="center" justify="center" minH="100vh" p={{ base: 4, md: 8 }}>
        <GlassCard />
      </Flex>
    </Box>
  )
}
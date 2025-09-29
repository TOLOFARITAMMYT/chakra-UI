import React from 'react'
import { Box, Flex, Avatar, Text, Stack } from '@chakra-ui/react'

const comments = [
  {
    id: 1,
    name: 'Ada Lovelace',
    avatar: 'https://i.pravatar.cc/100?img=32',
    text: 'This glass card looks slick and modern!'
  },
  {
    id: 2,
    name: 'Alan Turing',
    avatar: 'https://i.pravatar.cc/100?img=12',
    text: 'Loving the subtle blur and transparency.'
  },
  {
    id: 3,
    name: 'Grace Hopper',
    avatar: 'https://i.pravatar.cc/100?img=5',
    text: 'Great use of Chakra components to keep it clean.'
  }
]

export default function GlassCard() {
  return (
    <Box
      w={{ base: '100%', sm: 'md' }}
      maxW="lg"
      px={{ base: 4, md: 6 }}
      py={{ base: 5, md: 7 }}
      rounded="xl"
      bg="rgba(255, 255, 255, 0.12)"
      border="1px solid rgba(255, 255, 255, 0.3)"
      boxShadow="lg"
      backdropFilter="saturate(180%) blur(12px)"
    >
      <Text fontWeight="bold" fontSize="lg" mb={4} color="whiteAlpha.900">
        User Comments
      </Text>
      <Stack spacing={4}>
        {comments.map((c) => (
          <Flex key={c.id} align="flex-start">
            <Avatar name={c.name} src={c.avatar} size="md" mr={3} />
            <Box>
              <Text fontWeight="semibold" color="whiteAlpha.900">
                {c.name}
              </Text>
              <Text color="whiteAlpha.800">{c.text}</Text>
            </Box>
          </Flex>
        ))}
      </Stack>
    </Box>
  )
}
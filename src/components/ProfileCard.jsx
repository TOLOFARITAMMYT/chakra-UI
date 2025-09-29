import React from 'react'
import { Box, Flex, Avatar, Text, Button } from '@chakra-ui/react'

export default function ProfileCard({ avatar, name, location, title }) {
  const [following, setFollowing] = React.useState(false)

  return (
    <Box
      px={{ base: 4, md: 6 }}
      py={{ base: 5, md: 7 }}
      rounded="xl"
      bg="rgba(255, 255, 255, 0.12)"
      border="1px solid rgba(255, 255, 255, 0.3)"
      boxShadow="lg"
      backdropFilter="saturate(180%) blur(14px)"
    >
      <Flex direction="column" align="center" textAlign="center">
        <Avatar src={avatar} name={name} size="lg" mb={4} border="2px solid rgba(255,255,255,0.6)" />
        <Text fontWeight="bold" fontSize="lg" color="whiteAlpha.900">{name}</Text>
        <Text fontSize="sm" color="whiteAlpha.800" mt={1}>{location}</Text>
        <Text fontSize="sm" color="whiteAlpha.800" mt={3}>{title}</Text>

        <Flex mt={6} gap={3} w="full" justify="center" wrap="wrap">
          <Button variant="outline" colorScheme="whiteAlpha" size="sm">Message</Button>
          <Button
            size="sm"
            colorScheme={following ? 'blackAlpha' : 'whiteAlpha'}
            variant={following ? 'solid' : 'outline'}
            onClick={() => setFollowing((f) => !f)}
          >
            {following ? 'Following' : 'Follow'}
          </Button>
        </Flex>
      </Flex>
    </Box>
  )
}
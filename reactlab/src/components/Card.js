import { Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  return (
    <VStack
      backgroundColor="white"
      borderRadius="xl"
      overflow="hidden"
      alignItems="flex-start"
      spacing={0}
      color="black"
    >
      <Image src={imageSrc} alt={title} width="100%" height="240px" objectFit="cover" />
      <VStack alignItems="flex-start" spacing={4} p={6} width="100%">
        <Heading as="h3" size="md">
          {title}
        </Heading>
        <Text color="gray.600" fontSize="md">
          {description}
        </Text>
        <HStack spacing={2} alignItems="center">
          <Text fontWeight="bold">See more</Text>
          <FontAwesomeIcon icon={faArrowRight} size="1x" />
        </HStack>
      </VStack>
    </VStack>
  );
};

export default Card;

import React from "react";
import { Avatar, Heading, HStack, VStack } from "@chakra-ui/react";
import FullScreenSection from "./FullScreenSection";
import sample_image from './sample_image.png';

const greeting = "Hello, I am Pete!";
const bio1 = "A frontend developer";
const bio2 = "specialised in React";

// Implement the UI for the LandingSection component according to the instructions.
// Use a combination of Avatar, Heading and VStack components.
const AvatarImage = () => {
  return (
    <HStack gap="3">
      <Avatar
        name="John Doe"
        src={require("./sample_image.png")}
        size="xl"
      />
    </HStack>
  );
};

const LandingSection = () => (
  <FullScreenSection
    justifyContent="center"
    alignItems="center"
    isDarkBackground
    backgroundColor="#2A4365"
  >
    
    <AvatarImage />
  <h1 style={{fontWeight: "bold"}}>Hello, I am John Doe</h1>
  <h1 style={{fontSize: 45, textAlign: "center", fontWeight: 600}}>A fullStack developer specialised in React</h1>
  </FullScreenSection>
);

export default LandingSection;

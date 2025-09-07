import { Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  // Implement the UI for the Card component according to the instructions.
  // You should be able to implement the component with the elements imported above.
  // Feel free to import other UI components from Chakra UI if you wish to.
  return (<div style={{backgroundColor: "white", borderRadius: 10}}>


    
    <img src={imageSrc} style={{borderRadius: 10}} />
    <div style={{padding: 10}}>
    <h1 style={{color: "black", fontWeight: "bold"}}>{title}</h1>
    <h2 style={{color: "#929292ff", fontSize: 14}}>{description}</h2>

 <button
  style={{
    color: "black",
    display: "inline-flex",
    alignItems: "center",
    fontSize: 14,
    gap: "6px",
    lineHeight: 1, // avoids extra baseline space
  }}
>
  See more
  <FontAwesomeIcon
    icon={faArrowRight}
    size="xs"
    
    // make the icon match the text box
    style={{ width: "1em", height: "1em", verticalAlign: "-0.125em" }}
  />
</button>
    </div>
  </div>)
};

export default Card;

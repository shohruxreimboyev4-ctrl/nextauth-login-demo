import React from "react";

const About = () => {
  const randomNumber = Math.floor(Math.random() * 10);

  if (randomNumber > 5) {
    throw new Error("Random number is greater than 5");
  }
  return <div>About {randomNumber}</div>;
};

export default About;

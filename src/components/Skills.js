import { motion } from "framer-motion";
import React from "react";

const Skill = ({ name, x, y }) => {
  return (
    <motion.div
      className="flex items-center justify-center rounded-full font-semibold bg-dark text-light py-3 px-6 shadow-dark cursor-pointer absolute 
      dark:text-dark dark:bg-light lg:py-2 lg:px-4 md:text-sm md:py-1.5 md:px-3 xs:bg-transparent xs:dark:bg-transparent xs:text-dark xs:dark:text-light xs:font-bold"
      whileHover={{ scale: 1.05 }}
      initial={{ x: 0, y: 0 }}
      whileInView={{ x: x, y: y, transition: {duration: 1.5} }}
      transition={{ duration: 1.5 }}
      viewport={{ once: true }}
    >
      {name}
    </motion.div>
  );
};

const Skills = () => {
  return (
    <>
      <h1 className="font-bold text-8xl mt-64 w-full text-center md:text-6xl md:mt-32">Skills</h1>
      <div className="w-full h-screen relative flex items-center justify-center rounded-full bg-circualrLight dark:bg-circualrDark
      lg:h-[80vh] sm:-h-[60vh] xs:h-[50vh] 
      lg:bg-circualrLightLg lg:dark:bg-circualrDarkLg
      md:bg-circualrLightMd md:dark:bg-circualrDarkMd
      sm:bg-circualrLightSm sm:dark:bg-circualrDarkSm
      ">
        <motion.div
          className="flex items-center justify-center rounded-full font-semibold bg-dark text-light p-8 shadow-dark cursor-pointer 
          dark:text-dark dark:bg-light lg:p-6 md:p-4 xs:text-xs xs:p-2"
          whileHover={{ scale: 1.05 }}
        >
          Web
        </motion.div>

        <Skill name="TypeScript" x="-18vw" y="2vw" />
        <Skill name="Postman" x="-38vw" y="-2vw" />
        <Skill name="Javascript" x="16vw" y="8vw" />
        <Skill name="Bootstrap" x="16vw" y="-14vw" />
        <Skill name="ReactJS" x="0vw" y="9vw" />
        <Skill name="Python" x="0vw" y="17vw" />
        <Skill name="AI & LLM Engineering" x="-2vw" y="26vw" />
        <Skill name="NextJS" x="-20vw" y="-12vw" />
        <Skill name="Laravel" x="32vw" y="-5vw" />
        <Skill name="Nest.js" x="0vw" y="-22vw" />
        <Skill name="GO" x="-25vw" y="13vw" />
        <Skill name="Git" x="-5vw" y="-9vw" />
        <Skill name="Tailwind CSS" x="26vw" y="19vw" />
      </div>
    </>
  );
};

export default Skills;
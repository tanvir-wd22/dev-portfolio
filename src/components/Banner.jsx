import Container from './Container';
// eslint-disable-next-line no-unused-vars
import { motion } from 'motion/react';
import Typewriter from 'typewriter-effect';

const Banner = () => {
  const stringsArray = [
    'I build things for the web',
    'Passionate web developer',
    'Enthusiastic about linux',
  ];
  return (
    <Container
      id="home"
      className=" py-10 sm:py-24 flex flex-col gap-4 lg:gap-8 sm:px-10 xl:px-4"
    >
      <motion.h3
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="text-lg font-semibold tracking-wide text-teal-300"
      >
        Hi, My name is
      </motion.h3>

      <motion.h1
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="text-4xl lg:text-6xl font-bold flex flex-col"
      >
        Md. Tanvir Islam
        <span className="text-slate-400 font-semibold mt-2 lg:mt-4">
          <Typewriter
            options={{
              strings: stringsArray,
              autoStart: true,
              loop: true,
            }}
          ></Typewriter>
        </span>
      </motion.h1>
      <motion.p
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="sm:max-w-2xl text-slate-400 font-medium leading-7 text-justify"
      >
        I am a web developer with 2+ years of experience in React. I have a
        strong foundation in front-end & back-end development and am skilled in
        creating user-friendly and responsive web applications using React and
        its ecosystem
      </motion.p>
      <a
        href="https://github.com/tanvir-wd22"
        target="_blank"
        className="w-36 h-8 text-sm border border-teal-300 rounded-md text-teal-300 tracking-wide hover:bg-teal-300/10 duration-300 flex justify-center items-center font-semibold"
      >
        See my projects
      </a>
    </Container>
  );
};

export default Banner;

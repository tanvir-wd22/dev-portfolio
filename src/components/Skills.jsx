import Container from './Container';
import reactIcon from '../assets/react.svg';
import expressIcon from '../assets/expressjs.svg';
import mongoIcon from '../assets/mongodb.svg';
import tailwindIcon from '../assets/tailwindcss.svg';
import allskills from '../assets/allskills.jpg';
// eslint-disable-next-line no-unused-vars
import { motion } from 'motion/react';

const Skills = () => {
  const mernSkills = [
    { name: 'ReactJs', icon: reactIcon, level: 85 },
    { name: 'MongoDb', icon: mongoIcon, level: 75 },
    { name: 'ExpressJs', icon: expressIcon, level: 75 },
    { name: 'TailwindCss', icon: tailwindIcon, level: 85 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.8,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <Container id="skills">
      <div className="flex justify-center items-center py-10 sm:py-20 relative overflow-hidden">
        <div className="absolute top-[100px] left-64 inset-x-0 flex items-start justify-center">
          <div className="h-96 w-96 bg-linear-to-br from-blue-700 to-blue-500 blur-2xl opacity-40 rounded-full"></div>
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="w-full mx-auto z-10 relative px-4 sm:px-6 lg:px-0"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* images */}
            <motion.div
              variants={itemVariants}
              className="lg:w-1/2 flex justify-center lg:justify-start relative"
            >
              <div className="relative">
                <motion.img
                  src={allskills}
                  className="w-full relative z-10 rounded-xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                ></motion.img>
                {/* skills */}
                {mernSkills.map((skill, index) => {
                  const positions = [
                    { top: '5%', left: '20%' },
                    { top: '5%', right: '23%' },
                    { bottom: '90%', left: '30%' },
                    { bottom: '90%', right: '34%' },
                  ];
                  return (
                    <motion.div
                      key={skill.name}
                      style={positions[index]}
                      animate={{
                        y: [0, -10, 0],
                        rotate: [0, 5, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.5,
                        ease: 'easeInOut',
                      }}
                      className="absolute z-20"
                    >
                      <motion.div
                        className="bg-gray-800/80 backdrop-blur-sm rounded-full p-2 shadow-lg border border-blue-500/30"
                        whileHover={{
                          scale: 1.2,
                          boxShadow: '0 0 20px rgba(59,130, 246, 0.6)',
                        }}
                      >
                        <img
                          src={skill.icon}
                          className="w-12 h-12 object-contain"
                        ></img>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
            {/* content */}
            <motion.div variants={itemVariants} className="lg:w-1/2 text-white">
              <motion.h2
                variants={itemVariants}
                className="text-4xl sm:text-5xl font-bold mb-6"
              >
                <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-400 mr-3">
                  Core
                </span>
                Skills
              </motion.h2>

              <motion.p
                variants={itemVariants}
                transition={{ delay: 0.2 }}
                className="text-gray-300 mb-4 text-justify"
              >
                Building web apps with MongoDB, Express.js, React, and Node.js.
                Skilled in databases, APIs, and responsive UIs. Delivering
                clean, scalable full‑stack solutions with great user experience.
              </motion.p>
              {/* skills section */}
              <motion.div variants={itemVariants}>
                <div className="space-y-4">
                  {mernSkills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.1,
                      }}
                      viewport={{ once: true }}
                      className="flex items-center"
                    >
                      <div className="w-10 h-10 mr-4 bg-gray-800/80 backdrop-blur-sm rounded-full flex items-center justify-center border border-blue-500/30">
                        <img
                          src={skill.icon}
                          className="w-6 h-6 object-contain"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-300">{skill.name}</span>
                          <span className="text-cyan-300">{skill.level} %</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2.5">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            transition={{ duration: 1, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="bg-linear-to-r from-blue-500 to-cyan-500 h-2.5 rounded-full"
                          ></motion.div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </Container>
  );
};

export default Skills;

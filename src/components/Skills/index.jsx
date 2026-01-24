"use client";

import { motion } from "motion/react"
import {
  FaReact, FaNodeJs, FaHtml5, FaCss3, FaJs, FaPython, FaGitAlt, FaGithub
} from "react-icons/fa";
import {
  SiNextdotjs, SiAdonisjs, SiCplusplus, SiUnity, SiArduino,
  SiTailwindcss, SiFramer, SiGodotengine
} from "react-icons/si";

const skills = [
  { id: 1, name: "React.js", icon: <FaReact className="text-blue-400" size={50} /> },
  { id: 2, name: "Next.js", icon: <SiNextdotjs className="text-black" size={50} /> },
  { id: 3, name: "Node.js", icon: <FaNodeJs className="text-green-500" size={50} /> },
  { id: 4, name: "AdonisJs", icon: <SiAdonisjs className="text-purple-500" size={50} /> },
  { id: 5, name: "C++", icon: <SiCplusplus className="text-blue-600" size={50} /> },
  { id: 6, name: "Python", icon: <FaPython className="text-yellow-500" size={50} /> },
  { id: 7, name: "Unity", icon: <SiUnity className="text-gray-700" size={50} /> },
  { id: 8, name: "Godot", icon: <SiGodotengine className="text-blue-500" size={50} /> },
  { id: 9, name: "Arduino", icon: <SiArduino className="text-green-600" size={50} /> },
  { id: 10, name: "Git", icon: <FaGitAlt className="text-orange-600" size={50} /> },
  { id: 11, name: "GitHub", icon: <FaGithub className="text-black" size={50} /> },
  { id: 12, name: "HTML", icon: <FaHtml5 className="text-orange-500" size={50} /> },
  { id: 13, name: "CSS", icon: <FaCss3 className="text-blue-500" size={50} /> },
  { id: 14, name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" size={50} /> },
  { id: 15, name: "Framer Motion", icon: <SiFramer className="text-pink-500" size={50} /> },
  { id: 16, name: "JavaScript", icon: <FaJs className="text-yellow-400" size={50} /> }
];

import { useState, useEffect } from "react";

function Skills() {
  const [isMobile, setIsMobile] = useState(false);
  const [columnCount, setColumnCount] = useState(3);

  useEffect(() => {
    let timeoutId;
    const checkViewport = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setColumnCount(width < 640 ? 4 : 5);
    };

    const debouncedCheckViewport = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(checkViewport, 100);
    };

    checkViewport();
    window.addEventListener("resize", debouncedCheckViewport);
    return () => {
      window.removeEventListener("resize", debouncedCheckViewport);
      clearTimeout(timeoutId);
    };
  }, []);

  var spacing = 150;
  const positions = [];
  let layer = 0, countInLayer = 0, maxInLayer = 1;

  for (let i = 0; i < skills.length; i++) {
    countInLayer++;
    if (countInLayer >= maxInLayer) {
      countInLayer = 0;
      layer++;
      maxInLayer = layer * 6;
    }
    const angle = (countInLayer / maxInLayer) * (2 * Math.PI);
    const x = Math.cos(angle) * layer * spacing;
    const y = Math.sin(angle) * layer * spacing;
    positions.push({ x, y });
  }

  return (
    <div className={`bg-[#6247AA] text-white flex flex-col justify-center items-center px-[5vw] py-[3vh] relative transition-all duration-300 ${isMobile ? "h-auto gap-8" : "h-screen overflow-hidden"}`} id="skills">
      <p className={`text-3xl sm:text-5xl font-akshar text-center z-10 ${isMobile ? "" : "absolute top-[47vh]"}`}>Skills</p>

      <div className={`${isMobile ? "w-full flex justify-center gap-4 px-4" : "relative w-full h-full flex justify-center items-center"}`}>
        {isMobile ? (
          (() => {
            const columns = Array.from({ length: columnCount }, () => []);

            skills.forEach((skill, i) => {
              columns[i % columnCount].push(skill);
            });

            return columns.map((colSkills, colIndex) => (
              <div key={colIndex} className={`flex flex-col gap-4 ${colIndex % 2 === 1 ? "mt-12" : ""}`}>
                {colSkills.map((skill, index) => (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1, transition: { duration: 0.3, delay: (colIndex + index) * 0.05 } }}
                  >
                    <motion.div
                      className="flex justify-center items-center bg-white rounded-full shadow-lg cursor-pointer p-3"
                      whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
                      whileTap={{ scale: 0.95, transition: { duration: 0.1 } }}
                    >
                      <div className="scale-75">
                        {skill.icon}
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            ));
          })()
        ) : (
          skills.map((skill, index) => (
            <motion.div
              key={skill.id}
              className="absolute flex justify-center items-center"
              initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
              whileInView={{
                x: positions[index].x,
                y: positions[index].y,
                opacity: 1,
                scale: 1,
                transition: {
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: index * 0.2,
                },
              }}
            >
              <motion.div
                className="flex justify-center items-center bg-white rounded-full shadow-lg cursor-pointer p-4"
                whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.95, transition: { duration: 0.1 } }}
              >
                <div>
                  {skill.icon}
                </div>
              </motion.div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}

export default Skills
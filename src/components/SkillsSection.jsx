import { useState, useMemo, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "./SeactionHeader";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaBootstrap,
  FaGithub,
} from "react-icons/fa";
import { SiTailwindcss, SiFirebase } from "react-icons/si";
import { PiMicrosoftWordLogoFill } from "react-icons/pi";
import { VscVscode } from "react-icons/vsc";
import SkillCircle from "./SkillBar";
import HeadingAnimation from "../assets/headingAnimation";

const skillCategories = [
  {
    title: "Basic Languages",
    skills: [
      {
        name: "HTML",
        icon: <FaHtml5 className="text-orange-500" />,
        percentage: 80,
        color: "#f16529",
      },
      {
        name: "CSS",
        icon: <FaCss3Alt className="text-blue-500" />,
        percentage: 60,
        color: "#2965f1",
      },
      {
        name: "JavaScript",
        icon: <FaJs className="text-yellow-500" />,
        percentage: 60,
        color: "#f7df1e",
      },
    ],
  },
  {
    title: "Frontend Frameworks",
    skills: [
      {
        name: "React",
        icon: <FaReact className="text-blue-400" />,
        percentage: 40,
        color: "#61dafb",
      },
      {
        name: "Bootstrap",
        icon: <FaBootstrap className="text-purple-500" />,
        percentage: 70,
        color: "#7952B3",
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss className="text-cyan-500" />,
        percentage: 50,
        color: "#06B6D4",
      },
    ],
  },
  {
    title: "Backend",
    skills: [
      {
        name: "Node.js",
        icon: <FaNodeJs className="text-green-500" />,
        percentage: 0,
        color: "#68a063",
      },
      {
        name: "Firebase",
        icon: <SiFirebase className="text-yellow-500" />,
        percentage: 30,
        color: "#FFCA28",
      },
    ],
  },
  {
    title: "Other Tools",
    skills: [
      {
        name: "Git",
        icon: <FaGitAlt className="text-red-500" />,
        percentage: 10,
        color: "#f34f29",
      },
      {
        name: "GitHub",
        icon: <FaGithub className="text-gray-800 dark:text-white" />,
        percentage: 75,
        color: "gray",
      },
      {
        name: "VS Code",
        icon: <VscVscode className="text-blue-500" />,
        percentage: 90,
        color: "#007ACC",
      },
      {
        name: "MS Word",
        icon: <PiMicrosoftWordLogoFill className="text-blue-600" />,
        percentage: 85,
        color: "#2B579A",
      },
    ],
  },
];

const CategoryButton = memo(({ title, isSelected, onClick }) => (
  <motion.button
    className={`cursor-pointer whitespace-nowrap flex items-center justify-center ${
      isSelected
        ? "bg-indigo-700 text-white shadow-md"
        : "bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600"
    } transition-all duration-300 px-3 py-1.5 rounded-lg md:rounded-lg text-xs md:text-sm`}
    onClick={onClick}
    whileTap={{ scale: 0.8 }}
  >
    {title}
  </motion.button>
));

const SkillDisplay = memo(({ selectedCategory }) => {
  const selectedSkills = useMemo(
    () =>
      skillCategories.find((category) => category.title === selectedCategory)
        ?.skills || [],
    [selectedCategory]
  );

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={selectedCategory}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="md:p-8  p-5 flex flex-wrap justify-center gap-10"
      >
        {selectedSkills.map((skill, idx) => (
          <SkillCircle key={idx} {...skill} />
        ))}
      </motion.div>
    </AnimatePresence>
  );
});

function SkillSection({ heading }) {
  const [selectedCategory, setSelectedCategory] = useState(
    skillCategories[0].title
  );

  const handleCategorySelect = useMemo(
    () => (categoryTitle) => () => setSelectedCategory(categoryTitle),
    []
  );

  return (
    <section
      id="skills"
      className="md:px-8 px-3 py-4 transition-all duration-500 bg-blue-200 dark:bg-black"
    >
      <SectionHeader heading={heading} />

      <div className="flex justify-center items-center w-full px-2 sm:px-0">
        <HeadingAnimation className="category-cont flex flex-nowrap md:flex-wrap overflow-x-auto my-5 border-2 border-indigo-500/50 rounded-4xl max-w-[90vw] bg-gray-100 dark:bg-gray-900 gap-2 md:gap-3 p-3  text-xs md:text-sm shadow-inner dark:shadow-gray-900/20">
          {skillCategories.map((category, index) => (
            <CategoryButton
              key={index}
              title={category.title}
              isSelected={selectedCategory === category.title}
              onClick={handleCategorySelect(category.title)}
            />
          ))}
        </HeadingAnimation>
      </div>

      <SkillDisplay selectedCategory={selectedCategory} />
    </section>
  );
}

export default memo(SkillSection);

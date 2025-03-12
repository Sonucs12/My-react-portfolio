import { useState, useCallback, useMemo, memo } from "react";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiFirebase,
  SiTailwindcss,
  SiBootstrap,
} from "react-icons/si";

import ProjectContainer from "./ProjectContainer";
import SectionHeader from "./SeactionHeader"; // Note: There's a typo in the original import, keeping it as is
import { motion, AnimatePresence } from "framer-motion";

// Move all static data outside the component to prevent unnecessary re-creation
const techIcons = {
  HTML: SiHtml5,
  CSS: SiCss3,
  JavaScript: SiJavascript,
  React: SiReact,
  Nodejs: SiNodedotjs,
  MongoDB: SiMongodb,
  Firebase: SiFirebase,
  Tailwind: SiTailwindcss,
  Bootstrap: SiBootstrap,
};

const techMetadata = {
  HTML: { name: "HTML", icon: techIcons.HTML, color: "red" },
  CSS: { name: "CSS", icon: techIcons.CSS, color: "cyan" },
  JavaScript: {
    name: "JavaScript",
    icon: techIcons.JavaScript,
    color: "yellow",
  },
  React: { name: "React", icon: techIcons.React, color: "cyan" },
  Nodejs: { name: "Node.js", icon: techIcons.Nodejs, color: "green" },
  MongoDB: { name: "MongoDB", icon: techIcons.MongoDB, color: "green" },
  Firebase: { name: "Firebase", icon: techIcons.Firebase, color: "orange" },
  Tailwind: {
    name: "Tailwind CSS",
    icon: techIcons.Tailwind,
    color: "#38BDF8",
  },
  Bootstrap: { name: "Bootstrap", icon: techIcons.Bootstrap, color: "purple" },
};

const projects = [
  {
    projectName: "Personal Portfolio",
    projectTitle:
      "After learning React.js, I created this portfolio to showcase my projects and skills.",
    category: "React",
    projectImg: "/portfolio_react.png",
    codeLink: "/feedback",
    viewLink: "/",
    technologies: [
      techMetadata.React,
      techMetadata.Tailwind,
      techMetadata.JavaScript,
    ],
  },
  {
    projectName: "To-Do App",
    projectTitle:
      "Used to manage daily tasks with features like add, delete, and mark as completed.",
    category: "Web Tools",
    projectImg: "/todo_app.png",
    codeLink: "https://github.com/Sonucs12/To-do-list-app.git",
    viewLink: "https://to-do-list-app-sonu.netlify.app/",
    technologies: [
      techMetadata.HTML,
      techMetadata.CSS,
      techMetadata.JavaScript,
    ],
  },
  {
    projectName: "BMI Calculator",
    projectTitle: "Calculate BMI and get a categorized weight status.",
    category: "Web Tools",
    projectImg: "/bmi_calculator.png",
    codeLink: "https://github.com/Sonucs12/BMI-calculator.git",
    viewLink: "https://sonu-bmi-calculator.netlify.app/",
    technologies: [
      techMetadata.HTML,
      techMetadata.CSS,
      techMetadata.JavaScript,
    ],
  },
  {
    projectName: "Digital Calculator",
    projectTitle:
      "Has features of addition, subtraction, multiplication, division, and roots.",
    category: "Web Tools",
    projectImg: "/digital_calculator.png",
    codeLink: "https://github.com/Sonucs12/digital-calculator.git",
    viewLink: "https://sonu-calculator.netlify.app/",
    technologies: [
      techMetadata.HTML,
      techMetadata.CSS,
      techMetadata.JavaScript,
    ],
  },
  {
    projectName: "Tic-Tac-Toe Game",
    projectTitle:
      "Play with two players, includes score tracking and a coin toss feature.",
    category: "Games",
    projectImg: "/tic_tac_toe.png",
    codeLink: "https://github.com/Sonucs12/Tic-Tac-Toe-game",
    viewLink: "https://sonucs12.github.io/Tic-Tac-Toe-game/",
    technologies: [
      techMetadata.HTML,
      techMetadata.CSS,
      techMetadata.JavaScript,
    ],
  },
  {
    projectName: "Fake Instagram Post Creator",
    projectTitle: "Create realistic-looking fake Instagram posts.",
    category: "Web Tools",
    projectImg: "/fake_instagram_post.png",
    codeLink: "https://github.com/Sonucs12/Instagram-Post-Tempelate-Generator",
    viewLink: "https://sonucs12.github.io/Instagram-Post-Tempelate-Generator/",
    technologies: [
      techMetadata.HTML,
      techMetadata.CSS,
      techMetadata.JavaScript,
    ],
  },
  {
    projectName: "ATS Resume Maker",
    projectTitle: "Create ATS-friendly resumes with easy editing features.",
    category: "Web Tools",
    projectImg: "/ats_resume_maker.png",
    codeLink: "https://github.com/Sonucs12/ATS-Resume-maker",
    viewLink: "https://sonucs12.github.io/ATS-Resume-maker/",
    technologies: [
      techMetadata.HTML,
      techMetadata.CSS,
      techMetadata.JavaScript,
    ],
  },
  {
    projectName: "Quiz App",
    projectTitle: "Create and play quizzes with a score dashboard.",
    category: "Web Tools",
    projectImg: "/quiz-app.png",
    codeLink: "https://github.com/Sonucs12/QuizApp",
    viewLink: "https://sonucs12.github.io/QuizApp/",
    technologies: [
      techMetadata.HTML,
      techMetadata.CSS,
      techMetadata.JavaScript,
      techMetadata.Bootstrap,
      techMetadata.Firebase,
    ],
  },
  {
    projectName: "Rock Paper Scissors",
    projectTitle:
      "Play against the computer with a score-tracking system and sound effects.",
    category: "Games",
    projectImg: "/rock_paper_scissors.png",
    codeLink: "https://github.com/Sonucs12/Rock-paper-scissor.git",
    viewLink: "https://sonu-rock-paper-scissor-game.netlify.app/",
    technologies: [
      techMetadata.HTML,
      techMetadata.CSS,
      techMetadata.JavaScript,
    ],
  },
  {
    projectName: "HomiRep",
    projectTitle:
      "UI for home repair services like plumbing, electrician, carpenter, etc.",
    category: "UI & Web Design",
    projectImg: "/homerepair.png",
    codeLink:
      "https://github.com/Sonucs12/HOMIREP-a-techanicans-Booking-Website.git",
    viewLink: "https://homirep.netlify.app/",
    technologies: [
      techMetadata.HTML,
      techMetadata.CSS,
      techMetadata.JavaScript,
    ],
  },
  {
    projectName: "Personal Portfolio",
    projectTitle:
      "After learning HTML, CSS, and JavaScript, I created this portfolio.",
    category: "UI & Web Design",
    projectImg: "/portfolio_html.png",
    codeLink: "/feedback",
    viewLink: "https://sonucs-portfolio.netlify.app/",
    technologies: [
      techMetadata.HTML,
      techMetadata.CSS,
      techMetadata.JavaScript,
      techMetadata.Firebase,
    ],
  },
];

const categories = ["All", "React", "Web Tools", "Games", "UI & Web Design"];

// Memoize CategoryButton component to prevent unnecessary re-renders
const CategoryButton = memo(({ category, selectedCategory, onClick }) => (
  <button
    className={`cursor-pointer whitespace-nowrap ${
      selectedCategory === category
        ? "bg-indigo-700 text-white shadow-md"
        : "bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600"
    } transition-all duration-300 px-2 md:px-3 py-1 md:py-1.5 rounded-lg md:rounded-lg text-sm`}
    onClick={onClick}
  >
    {category}
  </button>
));

// Memoize ProjectItem component
const ProjectItem = memo(({ project }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false, amount: 0.2 }}
    transition={{ duration: 1, delay: 0.1 }}
    className="px-2"
  >
    <ProjectContainer project={project} />
  </motion.div>
));

function Projects({ heading }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(3);

  // Memoize filtered projects to avoid recalculation on every render
  const filteredProjects = useMemo(() => 
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory),
    [selectedCategory]
  );

  // Memoize the visible projects
  const visibleProjects = useMemo(() => 
    filteredProjects.slice(0, visibleCount),
    [filteredProjects, visibleCount]
  );

  // Use useCallback for event handlers to prevent recreations on each render
  const handleCategoryClick = useCallback((category) => {
    setSelectedCategory(category);
    setVisibleCount(3);
  }, []);

  const handleShowMore = useCallback(() => {
    if (visibleCount >= filteredProjects.length) {
      setVisibleCount(3);
    } else {
      setVisibleCount((prev) => prev + 3);
    }
  }, [visibleCount, filteredProjects.length]);

  return (
    <section
      id="projects"
      className="md:px-8 px-3 py-4 pb-10 transition-all duration-500 bg-gray-200 dark:bg-black"
    >
      <SectionHeader heading={heading} />

      <div className="flex justify-center items-center w-full px-2 sm:px-0">
        <div className="category-cont flex flex-nowrap md:flex-wrap overflow-x-auto my-5 border-2 border-indigo-500/50 rounded-4xl max-w-[90vw] bg-gray-100 dark:bg-gray-900 gap-2 md:gap-3 p-2 md:p-4 text-sm shadow-inner dark:shadow-gray-900/20">
          {categories.map((category) => (
            <CategoryButton
              key={category}
              category={category}
              selectedCategory={selectedCategory}
              onClick={() => handleCategoryClick(category)}
            />
          ))}
        </div>
      </div>

      <div className="pb-3 mt-2 flex flex-wrap justify-center gap-5">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-5"
          >
            {visibleProjects.map((project) => (
              <ProjectItem key={`${project.projectName}-${project.category}`} project={project} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {filteredProjects.length > 3 && (
        <div className="flex justify-center">
          <button
            onClick={handleShowMore}
            className="px-4 py-2 mt-5 text-xs md:text-sm cursor-pointer md:px-4 md:py-2 bg-indigo-700 text-white rounded-3xl hover:bg-indigo-600 transition duration-300"
          >
            {visibleCount >= filteredProjects.length
              ? "Show Less"
              : "Show More"}
          </button>
        </div>
      )}
    </section>
  );
}

export default Projects;
import { useState } from "react";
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
import SectionHeader from "./SeactionHeader";
import { motion, AnimatePresence } from "framer-motion";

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
    projectTitle: "After learning React.js, I created this portfolio to showcase my projects and skills.",
    category: "React",
    projectImg: "src/assets/portfolio_react.png",
    codeLink: "https://github.com/user/webdev",
    viewLink: "https://webdev.com",
    technologies: [techMetadata.React, techMetadata.Tailwind, techMetadata.JavaScript],
  },
  {
    projectName: "To-Do App",
    projectTitle: "Used to manage daily tasks with features like add, delete, and mark as completed.",
    category: "Web Tools",
    projectImg: "src/assets/todo_app.png",
    codeLink: "https://github.com/user/todo-app",
    viewLink: "https://todo-app.com",
    technologies: [techMetadata.HTML, techMetadata.CSS, techMetadata.JavaScript],
  },
  {
    projectName: "BMI Calculator",
    projectTitle: "Calculate BMI and get a categorized weight status.",
    category: "Web Tools",
    projectImg: "src/assets/bmi_calculator.png",
    codeLink: "https://github.com/user/bmi-calculator",
    viewLink: "https://bmi-calculator.com",
    technologies: [techMetadata.HTML, techMetadata.CSS, techMetadata.JavaScript],
  },
  {
    projectName: "Digital Calculator",
    projectTitle: "Has features of addition, subtraction, multiplication, division, and roots.",
    category: "Web Tools",
    projectImg: "src/assets/digital_calculator.png",
    codeLink: "https://github.com/user/reactproject",
    viewLink: "https://reactproject.com",
    technologies: [techMetadata.HTML, techMetadata.CSS, techMetadata.JavaScript],
  },
  {
    projectName: "Tic-Tac-Toe Game",
    projectTitle: "Play with two players, includes score tracking and a coin toss feature.",
    category: "Games",
    projectImg: "src/assets/tic_tac_toe.png",
    codeLink: "https://github.com/user/tic-tac-toe",
    viewLink: "https://tic-tac-toe.com",
    technologies: [techMetadata.HTML, techMetadata.CSS, techMetadata.JavaScript],
  },
  {
    projectName: "Fake Instagram Post Creator",
    projectTitle: "Create realistic-looking fake Instagram posts.",
    category: "Web Tools",
    projectImg: "src/assets/fake_instagram_post.png",
    codeLink: "https://github.com/user/fake-instagram",
    viewLink: "https://fake-instagram.com",
    technologies: [techMetadata.HTML, techMetadata.CSS, techMetadata.JavaScript],
  },
  {
    projectName: "ATS Resume Maker",
    projectTitle: "Create ATS-friendly resumes with easy editing features.",
    category: "Web Tools",
    projectImg: "src/assets/ats_resume_maker.png",
    codeLink: "https://github.com/user/ats-resume",
    viewLink: "https://ats-resume.com",
    technologies: [techMetadata.HTML, techMetadata.CSS, techMetadata.JavaScript],
  },
  {
    projectName: "Quiz App",
    projectTitle: "Create and play quizzes with a score dashboard.",
    category: "Web Tools",
    projectImg: "src/assets/quiz-app.png",
    codeLink: "https://github.com/user/quiz-app",
    viewLink: "https://quiz-app.com",
    technologies: [techMetadata.HTML, techMetadata.CSS, techMetadata.JavaScript, techMetadata.Bootstrap, techMetadata.Firebase],
  },
  {
    projectName: "Rock Paper Scissors",
    projectTitle: "Play against the computer with a score-tracking system and sound effects.",
    category: "Games",
    projectImg: "src/assets/rock_paper_scissors.png",
    codeLink: "https://github.com/user/rock-paper-scissors",
    viewLink: "https://rock-paper-scissors.com",
    technologies: [techMetadata.HTML, techMetadata.CSS, techMetadata.JavaScript],
  },
  {
    projectName: "HomiRep",
    projectTitle: "UI for home repair services like plumbing, electrician, carpenter, etc.",
    category: "UI & Web Design",
    projectImg: "src/assets/homerepair.png",
    codeLink: "https://github.com/user/homirep",
    viewLink: "https://homirep.com",
    technologies: [techMetadata.HTML, techMetadata.CSS, techMetadata.JavaScript],
  },
  {
    projectName: "Personal Portfolio",
    projectTitle: "After learning HTML, CSS, and JavaScript, I created this portfolio.",
    category: "UI & Web Design",
    projectImg: "src/assets/portfolio_html.png",
    codeLink: "https://github.com/user/html-css-portfolio",
    viewLink: "https://html-css-portfolio.com",
    technologies: [techMetadata.HTML, techMetadata.CSS, techMetadata.JavaScript, techMetadata.Firebase],
  },
  
];


const categories = ["All", "React", "Web Tools", "Games", "UI & Web Design"];

function Projects({ heading }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(3);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const handleShowMore = () => {
    if (visibleCount >= filteredProjects.length) {
      setVisibleCount(3);
    } else {
      setVisibleCount((prev) => prev + 3);
    }
  };

  return (
    <section
      id="projects"
      className="px-8 py-4 pb-10 transition-all duration-500 bg-gray-200 dark:bg-black"
    >
      <SectionHeader heading={heading} />

      <div className="flex justify-center items-center w-full px-2 sm:px-0">
        <div className="category-cont flex flex-nowrap md:flex-wrap overflow-x-auto my-5 border-2 border-indigo-500/50 rounded-4xl max-w-[90vw] bg-gray-100 dark:bg-gray-900 gap-2 md:gap-3 p-2 md:p-4 text-xs md:text-sm shadow-inner dark:shadow-gray-900/20">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`cursor-pointer whitespace-nowrap ${
                selectedCategory === category
                  ? "bg-indigo-700 text-white shadow-md"
                  : "bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600"
              } transition-all duration-300 px-2 md:px-3 py-1 md:py-1.5 rounded-lg md:rounded-lg text-xs md:text-sm`}
              onClick={() => {
                setSelectedCategory(category);
                setVisibleCount(3);
              }}
            >
              {category}
            </button>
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
            {filteredProjects.slice(0, visibleCount).map((project, index) => (
              <motion.div
                key={project.projectName}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 1, delay: 0.1 }}
                className="px-2"
              >
                <ProjectContainer project={project} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {filteredProjects.length > 3 && (
        <div className="flex justify-center">
          <button
            onClick={handleShowMore}
            className="px-4 py-2 text-xs md:text-sm cursor-pointer md:px-4 md:py-2 bg-indigo-700 text-white rounded-3xl hover:bg-indigo-600 transition duration-300"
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

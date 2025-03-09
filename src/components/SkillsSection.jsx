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

const skills = [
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
  {
    name: "React",
    icon: <FaReact className="text-blue-400" />,
    percentage: 40,
    color: "#61dafb",
  },
  {
    name: "Node.js",
    icon: <FaNodeJs className="text-green-500" />,
    percentage: 0,
    color: "#68a063",
  },
  {
    name: "Git",
    icon: <FaGitAlt className="text-red-500" />,
    percentage: 10,
    color: "#f34f29",
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-cyan-500" />,
    percentage: 50,
    color: "#06B6D4",
  },
  {
    name: "Firebase",
    icon: <SiFirebase className="text-yellow-500" />,
    percentage: 30,
    color: "#FFCA28",
  },
  {
    name: "Bootstrap",
    icon: <FaBootstrap className="text-purple-500" />,
    percentage: 70,
    color: "#7952B3",
  },
  {
    name: "VS Code",
    icon: <VscVscode className="text-blue-500" />,
    percentage: 90,
    color: "#007ACC",
  },
  {
    name: "GitHub",
    icon: <FaGithub className="text-gray-800 dark:text-white" />,
    percentage: 75,
    color: "gray",
  },
  {
    name: "MS Word",
    icon: <PiMicrosoftWordLogoFill className="text-blue-600" />,
    percentage: 85,
    color: "#2B579A",
  },
];

function SkillSection({ heading }) {
  return (
    <section
      id="skill"
      className="md:px-8 px-3 py-4 transition-all duration-500 bg-blue-200 dark:bg-black"
    >
      <SectionHeader heading={heading} />

      <div className="md:p-10 mt-5 p-5 flex justify-center aling-center flex-wrap dark:bg-black rounded-4xl gap-10 gap-y-10 w-auto">
        {skills.map((skill, index) => (
          <SkillCircle key={index} {...skill} />
        ))}
      </div>
    </section>
  );
}

export default SkillSection;

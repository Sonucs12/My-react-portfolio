import { FiGithub, FiExternalLink } from "react-icons/fi";
const ProjectContainer = ({ project }) => {
  return (
    <div className="w-80  mx-auto bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-3xl shadow-lg p-5 transition duration-300 flex flex-col pb-3 space-y-3 transform hover:-translate-y-1 relative h-100">
      <div className="flex flex-col text-center">
        <h2 className=" text-purple-600 mb-1 nd:text-2xl text-2xl font-extrabold">
          {project.projectName}
        </h2>
        <p className="text-gray-800 dark:text-gray-300 md:text-sm ">
          {project.projectTitle}
        </p>
      </div>

      <div className="w-full h-35 aspect-[2/1] rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-md transition duration-300 hover:shadow-lg">
        <img
          src={project.projectImg}
          alt={project.projectName}
          loading="lazy"
          className="w-full h-full  object-cover hover:scale-[1.02] transition duration-300"
        />
      </div>
      <div className="flex flex-col gap-1">
      <div className="flex justify-between mt-3 space-x-2">
  <a
    href={project.codeLink}
    target="_blank"
    rel="noopener noreferrer"
    className="w-1/2 flex items-center justify-center text-xs bg-gray-200 dark:bg-black border dark:border-gray-700 border-gray-400 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-800 text-gray-800 py-2 px-3 rounded-lg transition duration-600"
  >
    <FiGithub className="mr-1" /> Code
  </a>
  <a
    href={project.viewLink}
    target="_blank"
    rel="noopener noreferrer"
    className="w-1/2 flex items-center justify-center text-xs bg-gray-200 dark:bg-black border dark:border-gray-700 border-gray-400 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-800 text-gray-800 py-2 px-3 rounded-lg transition duration-600"
  >
    <FiExternalLink className="mr-1" /> View Project
  </a>
</div>

        <div className="flex flex-wrap justify-center mt-auto">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className="flex items-center bg-gray-200 dark:bg-black text-gray-800 dark:text-gray-200 py-1.5 px-3 rounded-lg text-[11px] mr-2 mb-1 shadow-sm transition duration-300 hover:shadow-lg border  dark:border-gray-700 border-gray-400 "
            >
              <tech.icon
                className="mr-1 text-xs"
                style={{ color: tech.color }}
              />
              {tech.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectContainer;

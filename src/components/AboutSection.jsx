import { useNavigate } from "react-router-dom";
import AboutSectionCard from "../AboutSectionContainer";
import SeactionHeader from "./SeactionHeader";
import MotionWrapper from "./MotionWrapper";

function AboutMe({ heading }) {
  const navigate = useNavigate();

  const sections = {
    about: { number: "01", title: "About", path: "/about" },
    experience: { number: "02", title: "Experience", path: "/experience" },
    internship: { number: "03", title: "Internship", path: "/internship" },
    education: { number: "04", title: "Education", path: "/education" },
  };

  return (
    <section
      id="about"
      className=" py-4 transition-all duration-500 bg-gray-200 dark:bg-black"
    ><div className="md:px-8 px-3">
      <SeactionHeader heading={heading} />
</div>
<MotionWrapper>
      <div className="container-scroll overflow-x-auto overflow-y-hidden pb-10 px-8">
        <div className="flex gap-8 md:h-[85vh] h-[55vh]">
          <div className="flex flex-col min-w-[16rem]">
            {" "}
          
              <div
                onClick={() => navigate(sections.about.path)}
                className="cursor-pointer"
              >
                <AboutSectionCard data={sections.about} />
              </div>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                I am a passionate web developer with a strong foundation in
                frontend technologies. My goal is to build
                high-quality, efficient, and user-friendly web applications.
              </p>
        
          </div>

          <div className="flex flex-col justify-end min-w-[18rem]">
        
              <div
                onClick={() => navigate(sections.experience.path)}
                className="cursor-pointer"
              >
                <AboutSectionCard data={sections.experience} />
              </div>
              <p className="font-bold text-gray-900 dark:text-gray-300">
                2 years of Frontend Development Experience
              </p>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                Build many projects, where I
                developed responsive web applications using React.js, Tailwind
                CSS, and Bootstrap. Contributed to optimizing performance and
                user experience.
              </p>
           
          </div>

          <div className="flex flex-col min-w-[17rem]">
        
              <div
                onClick={() => navigate(sections.internship.path)}
                className="cursor-pointer"
              >
                <AboutSectionCard data={sections.internship} />
              </div>
              <p className="font-bold text-gray-900 dark:text-gray-300">
                Web Development Intern <br></br>- GrapplTech
              </p>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                Responsible for creating HeroSection of a website using html and css.
              </p>
              <p className="font-bold text-gray-900 dark:text-gray-300">
                - OctaNet
              </p>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                Responsible for creating landing page and a digital calculator.
              </p>
          
          </div>

          <div className="flex flex-col justify-end min-w-[17rem]">
           
              <div
                onClick={() => navigate(sections.education.path)}
                className="cursor-pointer"
              >
                <AboutSectionCard data={sections.education} />
              </div>
              <p className="font-bold text-gray-900 dark:text-gray-300">
                Diploma in Computer Science and Engineering
              </p>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                I have completed my diploma course in 2024 with{" "}
                <b className="text-gray-900 dark:text-gray-200">9.08</b> CGPA.
              </p>{" "}
          
          </div>
        </div>
      </div></MotionWrapper>
    </section>
  );
}

export default AboutMe;

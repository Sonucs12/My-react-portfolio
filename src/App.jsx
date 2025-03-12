import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Header from "./components/Navbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import Projects from "./components/ProjectsSection.jsx";
import SkillSection from "./components/SkillsSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import AboutMe from "./components/AboutSection.jsx";

import AboutPage from "./pages/AboutPage.jsx";
import ExperiencePage from "./pages/ExperiencePage.jsx";
import InternshipPage from "./pages/InternshipPage.jsx";
import EducationPage from "./pages/EducationPage.jsx";
import FeedbackPage from "./pages/FeedbackPage.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Footer from "./components/Footer.jsx";
import ServiceSection from "./components/ServiceSection.jsx";
import ResumePopup from "./components/ResumePopup.jsx";
import ResumePage from "./pages/ResumePage.jsx";

const heading = {
  about: {
    title: "About",
    subtitle: "Know more about me",
  },
  projects: {
    title: "Projects",
    subtitle: "What I have done so far",
  },
  contact: {
    title: "Contact Us",
    subtitle: "What I have done so far",
    subTitleColor: "text-white/80",
    barColor: "bg-white dark:bg-purple-600",
  },
  skill: {
    title: "My Skills",
    subtitle: "What I have learned so far",
  },
};

const menuItems = [
  { label: "Home", to: "home" },
  { label: "About", to: "about" },
  { label: "Projects", to: "projects" },
  { label: "Contact", to: "contact" },
  { label: "Service", to: "service" },
];

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Header logo="MyPortfolio" menuItems={menuItems} />
        <HeroSection />
        <AboutMe heading={heading.about} />
        <SkillSection heading={heading.skill} />
        <Projects heading={heading.projects} />
        <ServiceSection></ServiceSection>
        <ContactSection heading={heading.contact} />
        <ResumePopup></ResumePopup>
        <Footer />
      </>
    ),
  },

  {
    path: "/feedback",
    element: (
      <>
        <ScrollToTop />
        <FeedbackPage />
      </>
    ),
  },
  {
    path: "/resumepage",
    element: (
      <>
        <ScrollToTop />
        <ResumePage />
      </>
    ),
  },
  {
    path: "/about",
    element: (
      <>
        <ScrollToTop />
        <AboutPage />
      </>
    ),
  },
  {
    path: "/experience",
    element: (
      <>
        <ScrollToTop />
        <ExperiencePage />{" "}
      </>
    ),
  },
  {
    path: "/internship",
    element: (
      <>
        <ScrollToTop /> <InternshipPage />{" "}
      </>
    ),
  },
  {
    path: "/education",
    element: (
      <>
        <ScrollToTop />
        <EducationPage />{" "}
      </>
    ),
  },
]);

function App() {
  return (
    <>
      <main className="transition-all duration-500 bg-white dark:bg-gray-900">
        <RouterProvider router={router} />
        
      </main>
    </>
  );
}

export default App;

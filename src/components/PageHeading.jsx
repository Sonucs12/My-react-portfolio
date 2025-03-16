import GoBackButton from "../components/GoBackButton";
import HeadingAnimation from "../assets/animation/headingAnimation";
function PageHeading({ PageTitle }) {
  return (
    <div className="flex justify-between">
      <span className="flex flex-col items-start mr-auto">
        <GoBackButton />
      </span>

      <HeadingAnimation className="flex flex-1 justify-center items-center">
        <h3 className="text-5xl md:text-[5rem] text-purple-700 font-extrabold md:first-letter:text-[8rem] first-letter:text-[4rem] first-letter:text-purple-700">
          {PageTitle.heading}
        </h3>
      </HeadingAnimation>
    </div>
  );
}

export default PageHeading;

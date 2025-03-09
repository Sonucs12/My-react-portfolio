import GoBackButton from "../components/GoBackButton";

function PageHeading({ PageTitle }) {
  return (
    <div className="flex justify-between h-30">
      <span className="flex flex-col items-start mr-auto">
        <GoBackButton />
      </span>

      <div className="flex flex-1 justify-center items-center">
        <span className="md:text-[8rem] text-[4rem] text-gray-600 opacity-30 font-bold">
          {PageTitle.number}
        </span>

        <h3 className="text-4xl md:text-[5rem] text-purple-700 font-extrabold md:first-letter:text-[8rem] first-letter:text-[2.5rem] first-letter:text-purple-700">
          {PageTitle.heading}
        </h3>
      </div>
    </div>
  );
}

export default PageHeading;

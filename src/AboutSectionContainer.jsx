const SectionCard = ({ data }) => {
  return (
    <div className="relative flex flex-col">
      <span className="text-[7rem] text-gray-500 opacity-30 font-bold absolute top-0 left-0">
        {data.number}
      </span>

      <h3 className="relative mt-22 text-2xl md:text-3xl text-purple-700 font-extrabold md:first-letter:text-[3.5rem] first-letter:text-[2.5rem] first-letter:text-purple-700">
        {data.title}
      </h3>
    </div>
  );
};

export default SectionCard;

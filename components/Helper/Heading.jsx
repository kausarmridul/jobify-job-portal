const Heading = ({ mainHeading, subHeading }) => {
  return (
    <div className="text-center p-3">
      <h1 className="text-black/90 text-[27px] font-bold">{mainHeading}</h1>
      <p className="mt-4 text-[15px] text-gray-800/80 font-medium">
        {subHeading}
      </p>
    </div>
  );
};

export default Heading;

import Image from "next/image";

const JobCategoryCard = ({ openPosition, title, image }) => {
  return (
    <div className="p-4 border-2 cursor-pointer hover:scale-110 hover:shadow-md transition-all duration-300 rounded-lg border-gray-500/10">
      <div className="flex items-center space-x-4">
        {/* Image */}
        <Image
          src={image}
          alt={title}
          width={60}
          height={60}
          className="rounded-full"
        />
        {/* Content */}
        <div>
          <h1 className="text-[17px] font-semibold mb-[0.4rem]">{title}</h1>
          <p className="text-sm text-black/50 font-semibold">{openPosition}</p>
        </div>
      </div>
    </div>
  );
};

export default JobCategoryCard;

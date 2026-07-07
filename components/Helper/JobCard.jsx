import Image from "next/image";
import { BiMoney } from "react-icons/bi";
import { FaMapLocation, FaRegBookmark } from "react-icons/fa6";

const JobCard = ({ job }) => {
  return (
    <div className="p-4 relative border-2 cursor-pointer hover:scale-110 transition-all hover:shadow-sm duration-300 border-gray-500/10 rounded-lg">
      <div className="flex items-center space-x-6">
        {/* image */}
        <div>
          <Image src={job?.image} alt={job?.title} width={50} height={50} />
        </div>
        {/* Content */}
        <div>
          <h1 className="text-[17px] font-semibold mb-[0.4rem]">
            {job?.title}
          </h1>
          <div className="flex items-center md:space-x-10 space-x-4">
            {/* Location */}
            <div className="flex items-center space-x-2">
              <FaMapLocation className="w-[0.8rem] h-[0.8rem] text-pink-700" />
              <p className="text-sm text-black/60 font-semibold">
                {job?.location}
              </p>
            </div>
            {/* Salary */}
            <div className="flex items-center space-x-2">
              <BiMoney className="w-[0.8rem] h-[0.8rem] text-pink-700" />
              <p className="text-sm text-black/60 font-semibold">
                {job?.salary}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4 mt-4">
            <div className="text-[10px] sm:text-sm text-black/80 px-3 sm:px-6 py-1 rounded-full font-semibold capitalize bg-green-400/30">
              {job?.jobtype}
            </div>
            <div className="text-[10px] sm:text-sm text-black/80 px-3 sm:px-6 py-1 rounded-full font-semibold capitalize bg-red-400/30">
              Private
            </div>
            <div className="text-[10px] sm:text-sm text-black/80 px-3 sm:px-6 py-1 rounded-full font-semibold capitalize bg-blue-400/30">
              Urgent
            </div>
          </div>
        </div>
      </div>
      <div className="absolute top-4 right-4">
        <FaRegBookmark className="w-4 h-4" />
      </div>
    </div>
  );
};

export default JobCard;

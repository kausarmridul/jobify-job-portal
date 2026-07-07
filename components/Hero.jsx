import { assets } from "@/assets";
import Image from "next/image";

const Hero = () => {
  return (
    <div className="pt-20 pb-12">
      <div className="w-full h-[60vh] flex flex-col items-center justify-center">
        <div className="w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
          {/* Content */}
          <div>
            <h1 className="text-[28px] sm:text-[35px] lg:text-[45px] xl:text-[60px] text-[#05264e] leading-12 lg:leading-16 font-extrabold">
              The <span className="text-blue-500">Easiest Way</span> <br /> To
              get Your New Job
            </h1>
            <p className="text-[#4f5e64] text-base md:text-[18px] mt-4">
              Each month, more than 3 million job seekers turn to website in
              their search for work, making over 140,000 applications every
              single day
            </p>
            {/* Search Box */}
            <div className="mt-6">
              <input
                type="text"
                placeholder="Search Job."
                className="w-[60%] md:w-[70%] lg:w-[75%] px-5 py-4 outline-none rounded-l-md bg-gray-200 "
              />
              <button className="px-5 py-4 outline-none rounded-r-md bg-blue-500 text-white">
                Search
              </button>
            </div>
          </div>
          {/* Image */}
          <div className="hidden lg:block">
            <Image
              src={assets.hero}
              alt={"Hero Image"}
              width={700}
              height={400}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

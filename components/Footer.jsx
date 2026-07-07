import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="pt-20 pb-12 bg-[#111]">
      <div className="w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 items-start pb-8 border-b-2 border-white/10">
        {/* 1st Part of Footer */}
        <div>
          <h1 className="text-2xl text-white mb-4 font-bold uppercase">
            jobify
          </h1>
          <p className="text-sm text-white/70">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Consequuntur sequi illum, corrupti quaerat repellendus est.
          </p>
          {/* Social Icon */}
          <div className="mt-6 flex items-center space-x-3">
            <div
              className="w-[2.4rem] h-[2.4rem] bg-blue-600 rounded-full flex 
            items-center justify-center flex-col"
            >
              <FaFacebookF className="text-white" />
            </div>
            <div
              className="w-[2.4rem] h-[2.4rem] bg-sky-400 rounded-full flex 
            items-center justify-center flex-col"
            >
              <FaTwitter className="text-white" />
            </div>
            <div
              className="w-[2.4rem] h-[2.4rem] bg-red-600 rounded-full flex 
            items-center justify-center flex-col"
            >
              <FaYoutube className="text-white" />
            </div>
            <div
              className="w-[2.4rem] h-[2.4rem] bg-red-400 rounded-full flex 
            items-center justify-center flex-col"
            >
              <FaInstagram className="text-white" />
            </div>
          </div>
        </div>
        {/* 2nd Part of Footer */}
        <div>
          <h1 className="text-[22px] w-fit text-white font-semibold mb-6">
            About US
          </h1>
          <p
            className="text-[15px] w-fit text-white/30 
          hover:text-yellow-300 mb-[0.7rem] cursor-pointer"
          >
            Job
          </p>
          <p
            className="text-[15px] w-fit text-white/30 
          hover:text-yellow-300 mb-[0.7rem] cursor-pointer"
          >
            Privacy
          </p>
          <p
            className="text-[15px] w-fit text-white/30 
          hover:text-yellow-300 mb-[0.7rem] cursor-pointer"
          >
            Policy
          </p>
          <p
            className="text-[15px] w-fit text-white/30 
          hover:text-yellow-300 mb-[0.7rem] cursor-pointer"
          >
            Application
          </p>
          <p
            className="text-[15px] w-fit text-white/30 
          hover:text-yellow-300 mb-[0.7rem] cursor-pointer"
          >
            Candidates
          </p>
        </div>
        {/* 3rd Part of Footer */}
        <div>
          <h1 className="text-[22px] w-fit text-white font-semibold mb-6">
            Quick Link
          </h1>
          <p
            className="text-[15px] w-fit text-white/30 
          hover:text-yellow-300 mb-[0.7rem] cursor-pointer"
          >
            All Jobs
          </p>
          <p
            className="text-[15px] w-fit text-white/30 
          hover:text-yellow-300 mb-[0.7rem] cursor-pointer"
          >
            Job details
          </p>
          <p
            className="text-[15px] w-fit text-white/30 
          hover:text-yellow-300 mb-[0.7rem] cursor-pointer"
          >
            How to Apply
          </p>
          <p
            className="text-[15px] w-fit text-white/30 
          hover:text-yellow-300 mb-[0.7rem] cursor-pointer"
          >
            Resume
          </p>
        </div>
        {/* 4th part of Footer */}
        <div>
          <h1 className="text-[22px] w-fit text-white font-semibold mb-6">
            Get in Touch
          </h1>
          <p
            className="text-[15px] w-fit text-white/30 
          hover:text-yellow-300 mb-[0.7rem] cursor-pointer"
          >
            +123 345 638763
          </p>
          <p
            className="text-[15px] w-fit text-white/30 
          hover:text-yellow-300 mb-[0.7rem] cursor-pointer"
          >
            example@gmail.com
          </p>
          <p
            className="text-[15px] w-fit text-white/30 
          hover:text-yellow-300 mb-[0.7rem] cursor-pointer"
          >
            Dhaka,Tangail Bangladesh
          </p>
        </div>
      </div>
      <h1 className="mt-8 text-sm w-[80%] mx-auto text-white/50 uppercase">
        COPYRIGHT BY HELLO HELLO - {new Date().getFullYear()}
      </h1>
    </footer>
  );
};

export default Footer;

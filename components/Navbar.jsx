import { assets } from "@/assets";
import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";
import Image from "next/image";
import Link from "next/link";
import User from "./Helper/User";

const Navbar = async () => {
  const session = await getServerSession(authOptions);
  return (
    <div className="h-[13vh] overflow-hidden shadow-md">
      <div className="w-[90%] md:w-[80%] h-full mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="w-37.5 h-37.5 md:w-62.5 md:h-62.5">
          <Link href={"/"}>
            <Image
              src={assets.logo}
              alt={"Logo"}
              width={250}
              height={250}
              className="w-full h-full"
            />
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          {!session && (
            <Link href={"/signup"}>
              <button className="px-4 py-1.5 text-sm sm:text-base sm:px-6 sm:py-2 bg-blue-600 font-semibold text-white rounded-lg hover:bg-blue-800 transition-all duration-300">
                Sign Up
              </button>
            </Link>
          )}
          {session && (
            <div className="flex items-center gap-3">
              <User session={session} />
              <button className="px-4 py-1.5 text-sm sm:text-base sm:px-6 sm:py-2 bg-orange-600 font-semibold text-white rounded-lg hover:bg-orange-800 transition-all duration-300">
                Post a Job
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
